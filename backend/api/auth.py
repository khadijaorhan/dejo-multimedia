import re
import uuid
from pathlib import Path

import cv2
import numpy as np
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from fastapi.responses import Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, EmailStr, Field

from auth.database import get_connection
from auth.security import create_access_token, decode_access_token, hash_password, verify_password

router = APIRouter(prefix="/api/auth", tags=["Authentication"])
bearer_scheme = HTTPBearer(auto_error=False)
MAX_AVATAR_BYTES = 2 * 1024 * 1024
USERNAME_PATTERN = re.compile(r"^[a-zA-Z0-9_]{3,30}$")


class RegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UpdateProfileRequest(BaseModel):
    username: str = Field(min_length=3, max_length=30)
    bio: str = Field(default="", max_length=160)
    full_name: str = Field(min_length=2, max_length=100)


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    created_at: str
    username: str | None = None
    bio: str = ""
    avatar: str | None = None


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


def normalize_email(email: str) -> str:
    return email.strip().lower()


def get_user_by_email(email: str):
    with get_connection() as connection:
        return connection.execute("SELECT * FROM users WHERE email = ?", (normalize_email(email),)).fetchone()


def get_user_by_id(user_id: int):
    with get_connection() as connection:
        return connection.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()


def serialize_user(user) -> UserResponse:
    return UserResponse(
        id=user["id"],
        full_name=user["full_name"],
        email=user["email"],
        created_at=str(user["created_at"]),
        username=user["username"],
        bio=user["bio"] or "",
        avatar=user["avatar"],
    )


def get_current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme)) -> UserResponse:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required.", headers={"WWW-Authenticate": "Bearer"})
    user_id = decode_access_token(credentials.credentials)
    if user_id is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token.", headers={"WWW-Authenticate": "Bearer"})
    user = get_user_by_id(user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found.", headers={"WWW-Authenticate": "Bearer"})
    return serialize_user(user)


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(data: RegisterRequest):
    email = normalize_email(str(data.email))
    full_name = data.full_name.strip()
    if len(full_name) < 2:
        raise HTTPException(status_code=422, detail="Full name must contain at least 2 characters.")
    if get_user_by_email(email):
        raise HTTPException(status_code=409, detail="An account with this email already exists.")
    encrypted_password = hash_password(data.password)
    try:
        with get_connection() as connection:
            cursor = connection.execute(
                "INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)",
                (full_name, email, encrypted_password),
            )
            user_id = cursor.lastrowid
            if user_id is None:
                raise HTTPException(status_code=500, detail="Could not create the account.")
            username = f"dejo_user_{user_id}"
            connection.execute("UPDATE users SET username = ? WHERE id = ?", (username, user_id))
            connection.commit()
    except Exception as exc:
        if "unique" in str(exc).lower() or "integrity" in str(exc).lower():
            raise HTTPException(status_code=409, detail="An account with this email already exists.")
        raise
    user = get_user_by_id(user_id)
    return AuthResponse(access_token=create_access_token(user_id), user=serialize_user(user))


@router.post("/login", response_model=AuthResponse)
def login(data: LoginRequest):
    user = get_user_by_email(str(data.email))
    if user is None or not verify_password(data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    return AuthResponse(access_token=create_access_token(user["id"]), user=serialize_user(user))


@router.get("/me", response_model=UserResponse)
def get_my_profile(current_user: UserResponse = Depends(get_current_user)):
    return current_user


@router.put("/profile", response_model=UserResponse)
def update_profile(data: UpdateProfileRequest, current_user: UserResponse = Depends(get_current_user)):
    username = data.username.strip().lower()
    full_name = data.full_name.strip()
    bio = data.bio.strip()
    if not USERNAME_PATTERN.fullmatch(username):
        raise HTTPException(status_code=422, detail="Username must be 3-30 characters and contain only letters, numbers, and underscores.")
    if len(full_name) < 2:
        raise HTTPException(status_code=422, detail="Full name must contain at least 2 characters.")
    try:
        with get_connection() as connection:
            connection.execute(
                "UPDATE users SET username = ?, full_name = ?, bio = ? WHERE id = ?",
                (username, full_name, bio, current_user.id),
            )
            connection.commit()
    except Exception as exc:
        if "unique" in str(exc).lower() or "integrity" in str(exc).lower():
            raise HTTPException(status_code=409, detail="This username is already taken.")
        raise
    return serialize_user(get_user_by_id(current_user.id))


@router.post("/profile/avatar", response_model=UserResponse)
async def upload_avatar(file: UploadFile = File(...), current_user: UserResponse = Depends(get_current_user)):
    content = await file.read(MAX_AVATAR_BYTES + 1)
    if not content or len(content) > MAX_AVATAR_BYTES:
        raise HTTPException(status_code=413, detail="Profile picture must be 2 MB or smaller.")
    if content.startswith(b"\x89PNG\r\n\x1a\n"):
        extension, media_type = ".png", "image/png"
    elif content.startswith(b"\xff\xd8\xff"):
        extension, media_type = ".jpg", "image/jpeg"
    elif content.startswith(b"RIFF") and content[8:12] == b"WEBP":
        extension, media_type = ".webp", "image/webp"
    else:
        raise HTTPException(status_code=422, detail="Only PNG, JPEG, and WebP images are supported.")
    image = cv2.imdecode(np.frombuffer(content, dtype=np.uint8), cv2.IMREAD_UNCHANGED)
    if image is None:
        raise HTTPException(status_code=422, detail="Invalid image file.")
    if image.shape[0] * image.shape[1] > 10_000_000:
        raise HTTPException(status_code=413, detail="Profile picture dimensions are too large.")
    filename = f"{uuid.uuid4().hex}{extension}"
    with get_connection() as connection:
        connection.execute(
            "UPDATE users SET avatar = ?, avatar_data = ?, avatar_mime = ? WHERE id = ?",
            (filename, content, media_type, current_user.id),
        )
        connection.commit()
    return serialize_user(get_user_by_id(current_user.id))


@router.get("/avatar/{user_id}")
def get_avatar(user_id: int):
    user = get_user_by_id(user_id)
    if user is None or not user["avatar"] or not user.get("avatar_data"):
        raise HTTPException(status_code=404, detail="Profile picture not found.")
    data = bytes(user["avatar_data"])
    media_type = user.get("avatar_mime") or "image/png"
    return Response(content=data, media_type=media_type, headers={"Cache-Control": "no-store"})
