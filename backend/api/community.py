from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import Response
from api.auth import get_current_user, UserResponse
from auth.database import get_connection

router = APIRouter(prefix='/api/community', tags=['Community'])


def public_post(post_id: int):
    with get_connection() as db:
        row = db.execute('SELECT * FROM gallery_images WHERE id=? AND published=1', (post_id,)).fetchone()
    if not row:
        raise HTTPException(404, 'Published post not found.')
    return row


@router.get('/posts')
def posts(user: UserResponse = Depends(get_current_user)):
    with get_connection() as db:
        rows = db.execute("""SELECT g.id, g.user_id, u.full_name AS author,
            g.title, g.operation, g.created_at,
            (SELECT COUNT(*) FROM post_likes l WHERE l.image_id=g.id) AS likes_count,
            EXISTS(SELECT 1 FROM post_likes l WHERE l.image_id=g.id AND l.user_id=?) AS liked
            FROM gallery_images g JOIN users u ON u.id=g.user_id
            WHERE g.published=1 ORDER BY g.id DESC""", (user.id,)).fetchall()
    return [{**dict(row), 'created_at': str(row['created_at']), 'liked': bool(row['liked'])} for row in rows]


@router.get('/posts/{post_id}/{version}')
def post_image(post_id: int, version: str, user: UserResponse = Depends(get_current_user)):
    if version not in ('original', 'processed'):
        raise HTTPException(404, 'Image version not found.')
    row = public_post(post_id)
    data = row['original_data'] if version == 'original' else row['processed_data']
    mime = (row.get('original_mime') if version == 'original' else row.get('processed_mime')) or 'image/png'
    if not data:
        raise HTTPException(404, 'Image not found.')
    return Response(content=bytes(data), media_type=mime, headers={'Cache-Control': 'no-store'})


@router.post('/posts/{post_id}/like')
def like_post(post_id: int, user: UserResponse = Depends(get_current_user)):
    public_post(post_id)
    with get_connection() as db:
        db.execute('INSERT OR IGNORE INTO post_likes(user_id,image_id) VALUES (?,?)', (user.id, post_id))
        db.commit()
        count = db.execute('SELECT COUNT(*) FROM post_likes WHERE image_id=?', (post_id,)).fetchone()[0] if not isinstance(db.execute('SELECT COUNT(*) AS c FROM post_likes WHERE image_id=?', (post_id,)).fetchone(), dict) else db.execute('SELECT COUNT(*) AS c FROM post_likes WHERE image_id=?', (post_id,)).fetchone()['c']
    return {'liked': True, 'likes_count': count}


@router.delete('/posts/{post_id}/like')
def unlike_post(post_id: int, user: UserResponse = Depends(get_current_user)):
    public_post(post_id)
    with get_connection() as db:
        db.execute('DELETE FROM post_likes WHERE user_id=? AND image_id=?', (user.id, post_id))
        db.commit()
        row = db.execute('SELECT COUNT(*) AS c FROM post_likes WHERE image_id=?', (post_id,)).fetchone()
        count = row['c'] if isinstance(row, dict) else row[0]
    return {'liked': False, 'likes_count': count}


@router.get('/profile')
def profile(user: UserResponse = Depends(get_current_user)):
    with get_connection() as db:
        row = db.execute("""SELECT
            (SELECT COUNT(*) FROM gallery_images WHERE user_id=? AND published=1) AS posts,
            (SELECT COUNT(*) FROM gallery_images WHERE user_id=?) AS edits,
            (SELECT COUNT(*) FROM post_likes l JOIN gallery_images g ON g.id=l.image_id
                WHERE g.user_id=? AND g.published=1) AS likes""", (user.id, user.id, user.id)).fetchone()
        operations = db.execute("""SELECT operation, COUNT(*) AS count FROM gallery_images
            WHERE user_id=? GROUP BY operation ORDER BY count DESC""", (user.id,)).fetchall()
    return {**dict(row), 'operations': [dict(x) for x in operations]}
