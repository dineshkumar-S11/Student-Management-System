# Student Registration & Management App

This project extends the supplied AdminCN Next.js dashboard template. The original AdminCN visual system, sidebar component, header, theme provider, UI primitives and layout are retained. Student features are added inside that existing shell.

## Stack
- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui (AdminCN template)
- Backend: Python 3.12, Flask REST API
- Database: MySQL

## Features
- Admin dashboard with live total-student, department and today's-registration statistics
- Google-Forms-style student registration form
- Student directory with search
- Edit and delete student records
- MySQL persistence through Flask API
- Responsive pages using the supplied AdminCN layout and components

## 1. Create the database
1. Open MySQL Workbench and connect to your local MySQL server.
2. Open `backend/schema.sql` and execute the complete script.
3. This creates the `student_management` database and `students` table.

## 2. Start the backend (Windows PowerShell)
Open a terminal in the `backend` folder:

```powershell
py -3.12 -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set `DB_PASSWORD` to your MySQL password. Then run:

```powershell
python app.py
```

The API runs at `http://127.0.0.1:5000`. Check `http://127.0.0.1:5000/api/health` to verify database connectivity.

## 3. Start the frontend
Open a second terminal in the project root:

```powershell
Copy-Item .env.local.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000/dashboard/orders`.

## 4. Main routes
- `/dashboard/orders` — Student dashboard
- `/students/new` — Student registration
- `/students/list` — Search, edit and delete students

## API endpoints
- `GET /api/students`
- `POST /api/students`
- `PUT /api/students/<id>`
- `DELETE /api/students/<id>`
- `GET /api/health`

## Notes
- Keep the original uploaded ZIP unchanged. This folder is the separate working copy.
- The dashboard and form require both the Flask backend and MySQL to be running for live database operations.
- Before public deployment, configure production environment variables, HTTPS, restricted CORS origins, authentication/authorization, rate limiting and secret management. The current development API is intended for local testing and does not include admin login yet.


## Local database setup

1. In MySQL Workbench, select the local MySQL connection and execute `backend/schema.sql`.
2. Copy `backend/.env.example` to `backend/.env`.
3. In `backend/.env`, replace `YOUR_MYSQL_PASSWORD` with the password for the MySQL account used by Workbench. Do not commit or share this file.
4. In the project root, create/activate a Python virtual environment and install `backend/requirements.txt`.
5. Start the API from the `backend` folder with `python app.py`; keep it running.
6. Start the Next.js app from the project root with `npm run dev`.
7. Open `http://localhost:3000/students/list`.

The project archive intentionally does not contain a real database password. If Workbench saved the password and you do not know it, use Workbench's stored connection credentials only if you can retrieve them; otherwise reset the MySQL account password before entering it in `backend/.env`.
