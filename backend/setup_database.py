"""One-time local MySQL setup. Prompts for the existing MySQL root password."""
from getpass import getpass
from pathlib import Path
import mysql.connector
from mysql.connector import Error

BASE = Path(__file__).resolve().parent
password = getpass("Enter your MySQL root password (input is hidden): ")

try:
    conn = mysql.connector.connect(
        host="127.0.0.1", port=3306, user="root", password=password,
        connection_timeout=5, charset="utf8mb4"
    )
    cursor = conn.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS student_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
    cursor.execute("USE student_management")
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INT AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(150) NOT NULL,
            email VARCHAR(190) NOT NULL UNIQUE,
            phone VARCHAR(20) NOT NULL,
            gender VARCHAR(40) NOT NULL,
            course VARCHAR(80) NOT NULL,
            department VARCHAR(120) NOT NULL,
            college_name VARCHAR(200) NOT NULL,
            state VARCHAR(100) NOT NULL,
            city VARCHAR(100) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    """)
    conn.commit()
    cursor.close()
    conn.close()

    env = (
        "DB_HOST=127.0.0.1\nDB_PORT=3306\nDB_USER=root\n"
        f'DB_PASSWORD="{password.replace(chr(92), chr(92) * 2).replace(chr(34), chr(92) + chr(34))}"\n'
        "DB_NAME=student_management\nFRONTEND_ORIGIN=http://localhost:3000,http://127.0.0.1:3000\n"
    )
    (BASE / ".env").write_text(env, encoding="utf-8")
    print("\nSUCCESS: student_management database and students table are ready.")
    print("The password was saved to backend/.env for the local Flask API.")
except Error as exc:
    print(f"\nMySQL setup failed: {exc}")
    print("Check that MySQL80 is running and that the root password is correct.")
