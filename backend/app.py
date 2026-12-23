from __future__ import annotations

import os
import hmac
import hashlib
import time
from functools import wraps
from contextlib import closing

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error, IntegrityError

load_dotenv()

app = Flask(__name__)
app.config["JSON_SORT_KEYS"] = False
allowed_origins = [
    item.strip().rstrip("/")
    for item in os.getenv(
        "FRONTEND_ORIGIN",
        "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if item.strip()
]

CORS(
    app,
    resources={
        r"/*": {
            "origins": allowed_origins,
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
        }
    },
    supports_credentials=False
)



TOKEN_TTL_SECONDS = 60 * 60 * 8

def _token_signature(email: str, expires: int) -> str:
    secret = os.getenv("ADMIN_TOKEN_SECRET", "")
    if not secret:
        raise RuntimeError("ADMIN_TOKEN_SECRET is not configured in backend/.env")
    payload = f"{email}:{expires}"
    return hmac.new(secret.encode(), payload.encode(), hashlib.sha256).hexdigest()

def _valid_admin_request() -> bool:
    header = request.headers.get("Authorization", "")
    if not header.startswith("Bearer "):
        return False
    token = header[7:]
    try:
        email, expires_text, signature = token.split(":", 2)
        expires = int(expires_text)
        if expires < int(time.time()) or email.lower() != os.getenv("ADMIN_EMAIL", "").strip().lower():
            return False
        expected = _token_signature(email, expires)
        return hmac.compare_digest(signature, expected)
    except (ValueError, RuntimeError):
        return False

def admin_required(function):
    @wraps(function)
    def wrapped(*args, **kwargs):
        if not _valid_admin_request():
            return jsonify(error="Admin authentication required."), 401
        return function(*args, **kwargs)
    return wrapped


FIELDS = [
    "full_name", "email", "phone", "gender", "course",
    "department", "college_name", "state", "city"
]



def db():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        port=int(os.getenv("DB_PORT", "4000")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "student_management"),
        connection_timeout=10,
        charset="utf8mb4",
        use_unicode=True,
        ssl_ca=os.getenv("DB_SSL_CA"),
        ssl_verify_cert=True,
        ssl_verify_identity=True,
    )


def serialize(row):
    keys = ["id"] + FIELDS + ["created_at"]
    return {
        key: (value.isoformat(sep=" ") if key == "created_at" and value else value)
        for key, value in zip(keys, row)
    }


@app.get("/api/health")
def health():
    try:
        with closing(db()) as conn:
            with closing(conn.cursor()) as cursor:
                cursor.execute("SELECT DATABASE(), VERSION()")
                database, version = cursor.fetchone()
        return jsonify(status="ok", database=database, mysql_version=version)
    except Error as exc:
        app.logger.exception("Database health check failed")
        return jsonify(status="error", error=str(exc), hint="Check backend/.env and make sure MySQL80 is running."), 503


@app.post("/api/admin/login")
@app.post("/admin/login")
def admin_login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip()
    password = str(data.get("password", ""))
    expected_email = os.getenv("ADMIN_EMAIL", "").strip()
    expected_password = os.getenv("ADMIN_PASSWORD", "")
    if not expected_email or not expected_password or not os.getenv("ADMIN_TOKEN_SECRET"):
        return jsonify(error="Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_TOKEN_SECRET in backend/.env."), 503
    if not hmac.compare_digest(email.lower(), expected_email.lower()) or not hmac.compare_digest(password, expected_password):
        return jsonify(error="Invalid administrator email or password."), 401
    expires = int(time.time()) + TOKEN_TTL_SECONDS
    token = f"{expected_email}:{expires}:{_token_signature(expected_email, expires)}"
    return jsonify(token=token, name="Administrator", email=expected_email, expires_at=expires)


@app.get("/api/students")
@admin_required
def get_students():
    try:
        with closing(db()) as conn:
            with closing(conn.cursor()) as cursor:
                cursor.execute(
                    """SELECT id, full_name, email, phone, gender, course, department,
                              college_name, state, city, created_at
                       FROM students ORDER BY created_at DESC, id DESC"""
                )
                rows = [serialize(row) for row in cursor.fetchall()]
        return jsonify(total=len(rows), students=rows)
    except Error as exc:
        app.logger.exception("Could not fetch student records")
        return jsonify(error=str(exc)), 503


@app.post("/api/students")
def create_student():
    data = request.get_json(silent=True) or {}
    cleaned = {field: str(data.get(field, "")).strip() for field in FIELDS}
    missing = [field for field, value in cleaned.items() if not value]
    if missing:
        return jsonify(error="Required fields missing: " + ", ".join(missing)), 400

    try:
        with closing(db()) as conn:
            with closing(conn.cursor()) as cursor:
                cursor.execute(
                    """INSERT INTO students
                       (full_name, email, phone, gender, course, department, college_name, state, city)
                       VALUES (%(full_name)s, %(email)s, %(phone)s, %(gender)s, %(course)s,
                               %(department)s, %(college_name)s, %(state)s, %(city)s)""",
                    cleaned,
                )
                new_id = cursor.lastrowid
            conn.commit()
        return jsonify(message="Student registered successfully.", id=new_id), 201
    except IntegrityError:
        return jsonify(error="This email address is already registered."), 409
    except Error as exc:
        app.logger.exception("Student registration failed")
        return jsonify(error=str(exc)), 503


@app.put("/api/students/<int:student_id>")
@admin_required
def update_student(student_id: int):
    data = request.get_json(silent=True) or {}
    allowed = ["full_name", "email", "phone", "gender", "course", "department", "college_name", "state", "city"]
    updates = [field for field in allowed if field in data]
    if not updates:
        return jsonify(error="No editable fields provided."), 400

    try:
        with closing(db()) as conn:
            with closing(conn.cursor()) as cursor:
                assignments = ", ".join(f"`{field}` = %s" for field in updates)
                cursor.execute(
                    f"UPDATE students SET {assignments} WHERE id = %s",
                    [str(data[field]).strip() for field in updates] + [student_id],
                )
                changed = cursor.rowcount
            conn.commit()
        if not changed:
            return jsonify(error="Student not found or no changes were made."), 404
        return jsonify(message="Student updated successfully.")
    except IntegrityError:
        return jsonify(error="This email address is already registered."), 409
    except Error as exc:
        app.logger.exception("Student update failed")
        return jsonify(error=str(exc)), 503


@app.delete("/api/students/<int:student_id>")
@admin_required
def delete_student(student_id: int):
    try:
        with closing(db()) as conn:
            with closing(conn.cursor()) as cursor:
                cursor.execute("DELETE FROM students WHERE id = %s", (student_id,))
                changed = cursor.rowcount
            conn.commit()
        if not changed:
            return jsonify(error="Student not found."), 404
        return jsonify(message="Student deleted successfully.")
    except Error as exc:
        app.logger.exception("Student delete failed")
        return jsonify(error=str(exc)), 503



if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 10000)),
        debug=False
    )

