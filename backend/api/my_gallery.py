import uuid
import cv2
import numpy as np
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from fastapi.responses import Response
from pydantic import BaseModel

from api.auth import get_current_user, UserResponse
from auth.database import get_connection, IS_POSTGRES

router = APIRouter(prefix='/api/my-gallery', tags=['My Gallery'])
MAX_BYTES = 10 * 1024 * 1024


class GalleryItem(BaseModel):
    id: int
    title: str
    operation: str
    created_at: str
    published: bool = False
    likes_count: int = 0


def initialize_gallery_database():
    with get_connection() as db:
        if IS_POSTGRES:
            db.execute('''CREATE TABLE IF NOT EXISTS gallery_images (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                title TEXT NOT NULL,
                operation TEXT NOT NULL,
                original_path TEXT NOT NULL,
                processed_path TEXT NOT NULL,
                original_data BYTEA,
                processed_data BYTEA,
                original_mime TEXT DEFAULT 'image/png',
                processed_mime TEXT DEFAULT 'image/png',
                published INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP::text
            )''')
            db.execute("""CREATE TABLE IF NOT EXISTS post_likes (
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                image_id INTEGER NOT NULL REFERENCES gallery_images(id) ON DELETE CASCADE,
                PRIMARY KEY (user_id, image_id)
            )""")
            db.commit()
            return

        db.execute('''CREATE TABLE IF NOT EXISTS gallery_images (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            operation TEXT NOT NULL,
            original_path TEXT NOT NULL,
            processed_path TEXT NOT NULL,
            original_data BLOB,
            processed_data BLOB,
            original_mime TEXT DEFAULT 'image/png',
            processed_mime TEXT DEFAULT 'image/png',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )''')
        columns = {row['name'] for row in db.execute('PRAGMA table_info(gallery_images)')}
        if 'published' not in columns:
            db.execute('ALTER TABLE gallery_images ADD COLUMN published INTEGER NOT NULL DEFAULT 0')
        if 'original_data' not in columns:
            db.execute('ALTER TABLE gallery_images ADD COLUMN original_data BLOB')
        if 'processed_data' not in columns:
            db.execute('ALTER TABLE gallery_images ADD COLUMN processed_data BLOB')
        if 'original_mime' not in columns:
            db.execute("ALTER TABLE gallery_images ADD COLUMN original_mime TEXT DEFAULT 'image/png'")
        if 'processed_mime' not in columns:
            db.execute("ALTER TABLE gallery_images ADD COLUMN processed_mime TEXT DEFAULT 'image/png'")
        db.execute("""CREATE TABLE IF NOT EXISTS post_likes (
            user_id INTEGER NOT NULL, image_id INTEGER NOT NULL,
            PRIMARY KEY (user_id, image_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (image_id) REFERENCES gallery_images(id) ON DELETE CASCADE
        )""")
        db.commit()


async def read_valid_image(file: UploadFile) -> tuple[bytes, str, str]:
    content = await file.read(MAX_BYTES + 1)
    if not content or len(content) > MAX_BYTES:
        raise HTTPException(413, 'Each image must be between 1 byte and 10 MB.')
    image = cv2.imdecode(np.frombuffer(content, dtype=np.uint8), cv2.IMREAD_UNCHANGED)
    if image is None:
        raise HTTPException(422, 'Invalid image data.')
    if image.shape[0] * image.shape[1] > 25_000_000:
        raise HTTPException(413, 'Image dimensions are too large.')
    extension, mime = '.png', 'image/png'
    if content.startswith(b'\xff\xd8\xff'):
        extension, mime = '.jpg', 'image/jpeg'
    elif content.startswith(b'RIFF') and content[8:12] == b'WEBP':
        extension, mime = '.webp', 'image/webp'
    elif not content.startswith(b'\x89PNG\r\n\x1a\n'):
        raise HTTPException(422, 'Only PNG, JPEG and WebP images are supported.')
    return content, extension, mime


def owned_item(image_id: int, user_id: int):
    with get_connection() as db:
        row = db.execute('SELECT * FROM gallery_images WHERE id = ? AND user_id = ?', (image_id, user_id)).fetchone()
    if row is None:
        raise HTTPException(404, 'Image not found.')
    return row


@router.post('', response_model=GalleryItem, status_code=201)
async def save_image(
    title: str = Form(...),
    operation: str = Form(...),
    original: UploadFile = File(...),
    processed: UploadFile = File(...),
    user: UserResponse = Depends(get_current_user),
):
    title = title.strip()
    operation = operation.strip()
    if not 1 <= len(title) <= 120 or not 1 <= len(operation) <= 120:
        raise HTTPException(422, 'Title and operation must be 1-120 characters.')
    original_bytes, original_ext, original_mime = await read_valid_image(original)
    processed_bytes, processed_ext, processed_mime = await read_valid_image(processed)
    key = uuid.uuid4().hex
    original_name = key + '-original' + original_ext
    processed_name = key + '-processed' + processed_ext
    with get_connection() as db:
        cursor = db.execute('''INSERT INTO gallery_images
            (user_id, title, operation, original_path, processed_path, original_data, processed_data, original_mime, processed_mime)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)''',
            (user.id, title, operation, original_name, processed_name, original_bytes, processed_bytes, original_mime, processed_mime))
        db.commit()
        row = db.execute('SELECT id, title, operation, created_at, published FROM gallery_images WHERE id = ?', (cursor.lastrowid,)).fetchone()
    return {**dict(row), 'created_at': str(row['created_at']), 'published': bool(row['published']), 'likes_count': 0}


@router.get('', response_model=list[GalleryItem])
def list_images(user: UserResponse = Depends(get_current_user)):
    with get_connection() as db:
        rows = db.execute("""SELECT g.id, g.title, g.operation, g.created_at, g.published,
            (SELECT COUNT(*) FROM post_likes l WHERE l.image_id=g.id) AS likes_count
            FROM gallery_images g WHERE g.user_id = ? ORDER BY g.id DESC""", (user.id,)).fetchall()
    return [{**dict(row), 'created_at': str(row['created_at']), 'published': bool(row['published'])} for row in rows]


@router.get('/{image_id}/{version}')
def get_image(image_id: int, version: str, user: UserResponse = Depends(get_current_user)):
    if version not in ('original', 'processed'):
        raise HTTPException(404, 'Image version not found.')
    row = owned_item(image_id, user.id)
    data = row['original_data'] if version == 'original' else row['processed_data']
    mime = (row.get('original_mime') if version == 'original' else row.get('processed_mime')) or 'image/png'
    if not data:
        raise HTTPException(404, 'Image file not found.')
    return Response(content=bytes(data), media_type=mime, headers={'Cache-Control': 'no-store'})


@router.delete('/{image_id}', status_code=204)
def delete_image(image_id: int, user: UserResponse = Depends(get_current_user)):
    owned_item(image_id, user.id)
    with get_connection() as db:
        db.execute('DELETE FROM gallery_images WHERE id = ? AND user_id = ?', (image_id, user.id))
        db.commit()


@router.post('/{image_id}/publish')
def publish_image(image_id: int, user: UserResponse = Depends(get_current_user)):
    owned_item(image_id, user.id)
    with get_connection() as db:
        db.execute('UPDATE gallery_images SET published=1 WHERE id=? AND user_id=?', (image_id, user.id))
        db.commit()
    return {'published': True}


@router.post('/{image_id}/unpublish')
def unpublish_image(image_id: int, user: UserResponse = Depends(get_current_user)):
    owned_item(image_id, user.id)
    with get_connection() as db:
        db.execute('UPDATE gallery_images SET published=0 WHERE id=? AND user_id=?', (image_id, user.id))
        db.commit()
    return {'published': False}
