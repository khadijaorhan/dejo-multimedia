import os
import sqlite3
from pathlib import Path

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

IS_POSTGRES = DATABASE_URL.startswith("postgresql://")
DATABASE_PATH = Path(__file__).resolve().parent.parent / "dejo.db"


class _PgCursorWrapper:
    def __init__(self, cursor):
        self._cursor = cursor
        self.lastrowid = None

    def fetchone(self):
        return self._cursor.fetchone()

    def fetchall(self):
        return self._cursor.fetchall()

    def __iter__(self):
        return iter(self._cursor)


class _PgConnectionWrapper:
    def __init__(self, conn):
        self._conn = conn

    def execute(self, sql: str, params=()):
        import psycopg2.extras
        pg_sql = sql.replace("?", "%s")
        if "INSERT OR IGNORE INTO post_likes" in pg_sql:
            pg_sql = pg_sql.replace("INSERT OR IGNORE INTO post_likes(user_id,image_id) VALUES (%s,%s)",
                                    "INSERT INTO post_likes(user_id,image_id) VALUES (%s,%s) ON CONFLICT DO NOTHING")
        is_insert = pg_sql.lstrip().upper().startswith("INSERT INTO") and "ON CONFLICT" not in pg_sql.upper() and "RETURNING" not in pg_sql.upper()
        if is_insert:
            pg_sql = pg_sql.rstrip().rstrip(";") + " RETURNING id"
        cur = self._conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        cur.execute(pg_sql, params)
        wrapper = _PgCursorWrapper(cur)
        if is_insert:
            row = cur.fetchone()
            if row and "id" in row:
                wrapper.lastrowid = row["id"]
        return wrapper

    def commit(self):
        self._conn.commit()

    def close(self):
        self._conn.close()

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        if exc_type:
            self._conn.rollback()
        else:
            self._conn.commit()
        self._conn.close()


def get_connection():
    if IS_POSTGRES:
        import psycopg2
        conn = psycopg2.connect(DATABASE_URL)
        return _PgConnectionWrapper(conn)
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def initialize_database():
    with get_connection() as connection:
        if IS_POSTGRES:
            connection.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id SERIAL PRIMARY KEY,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT NOT NULL,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP::text,
                    username TEXT,
                    bio TEXT NOT NULL DEFAULT '',
                    avatar TEXT,
                    avatar_data BYTEA,
                    avatar_mime TEXT
                )
            """)
            connection.execute("""
                CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_unique
                ON users(LOWER(username))
            """)
            connection.commit()
            return

        connection.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        """)
        columns = {row["name"] for row in connection.execute("PRAGMA table_info(users)")}
        if "username" not in columns:
            connection.execute("ALTER TABLE users ADD COLUMN username TEXT")
        if "bio" not in columns:
            connection.execute("ALTER TABLE users ADD COLUMN bio TEXT NOT NULL DEFAULT ''")
        if "avatar" not in columns:
            connection.execute("ALTER TABLE users ADD COLUMN avatar TEXT")
        if "avatar_data" not in columns:
            connection.execute("ALTER TABLE users ADD COLUMN avatar_data BLOB")
        if "avatar_mime" not in columns:
            connection.execute("ALTER TABLE users ADD COLUMN avatar_mime TEXT")

        users = connection.execute("SELECT id, username FROM users ORDER BY id").fetchall()
        for user in users:
            if user["username"] is None or not user["username"].strip():
                connection.execute("UPDATE users SET username = ? WHERE id = ?", (f"dejo_user_{user['id']}", user["id"]))

        connection.execute("""
            CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_unique
            ON users(username COLLATE NOCASE)
        """)
        connection.commit()
