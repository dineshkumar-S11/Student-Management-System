"""Save and verify the credentials of the MySQL application user."""
from getpass import getpass
from pathlib import Path
import mysql.connector
from mysql.connector import Error

base = Path(__file__).resolve().parent
user = input("MySQL application username [sms_app]: ").strip() or "sms_app"
password = getpass("Password for that MySQL user (hidden): ")
try:
    conn = mysql.connector.connect(
        host="127.0.0.1", port=3306, user=user, password=password,
        database="student_management", connection_timeout=5,
    )
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM students")
    cursor.fetchone()
    cursor.close()
    conn.close()
    escaped = password.replace("\\", "\\\\").replace('"', '\\"')
    env = (
        "DB_HOST=127.0.0.1\nDB_PORT=3306\n"
        f"DB_USER={user}\nDB_PASSWORD=\"{escaped}\"\n"
        "DB_NAME=student_management\n"
        "FRONTEND_ORIGIN=http://localhost:3000,http://127.0.0.1:3000\n"
    )
    (base / ".env").write_text(env, encoding="utf-8")
    print("SUCCESS: MySQL connection verified and backend/.env saved.")
except Error as exc:
    print(f"Connection failed: {exc}")
    print("Check the MySQL username/password and confirm the database/table exist.")
