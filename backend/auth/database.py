import sqlite3
from pathlib import Path

DATABASE_PATH = Path(__file__).resolve().parent.parent / "dejo.db"


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def initialize_database():
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
            """
        )

        columns = {
            row["name"]
            for row in connection.execute(
                "PRAGMA table_info(users)"
            )
        }

        if "username" not in columns:
            connection.execute(
                "ALTER TABLE users ADD COLUMN username TEXT"
            )

        if "bio" not in columns:
            connection.execute(
                "ALTER TABLE users ADD COLUMN bio TEXT NOT NULL DEFAULT ''"
            )

        if "avatar" not in columns:
            connection.execute(
                "ALTER TABLE users ADD COLUMN avatar TEXT"
            )

        # Give existing accounts unique usernames without
        # changing their IDs, passwords, or saved content.
        users = connection.execute(
            """
            SELECT id, username
            FROM users
            ORDER BY id
            """
        ).fetchall()

        for user in users:
            if user["username"] is None or not user["username"].strip():
                username = f"dejo_user_{user['id']}"

                connection.execute(
                    """
                    UPDATE users
                    SET username = ?
                    WHERE id = ?
                    """,
                    (username, user["id"]),
                )

        connection.execute(
            """
            CREATE UNIQUE INDEX IF NOT EXISTS
            idx_users_username_unique
            ON users(username COLLATE NOCASE)
            """
        )

        connection.commit()
