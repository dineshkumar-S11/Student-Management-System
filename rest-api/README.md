# Module 03 — Student Management REST API

This is a separate Node.js + Express backend added alongside the existing Next.js frontend and Flask backend. It reuses the existing `student_management.students` table. The existing application files and Flask backend are preserved.

## Requirements
- Node.js LTS
- MySQL Server running locally
- Existing database/table created using `backend/schema.sql`

## Setup (Windows PowerShell)
From the project root:

```powershell
cd rest-api
npm install
Copy-Item .env.example .env
```

Open `rest-api/.env` and set the password for the existing MySQL `sms_app` user. Do not commit `.env`.

If the `sms_app` user does not exist, create it in MySQL Workbench (choose your own password):

```sql
CREATE USER IF NOT EXISTS 'sms_app'@'127.0.0.1' IDENTIFIED BY 'ChooseYourOwnStrongPassword';
GRANT SELECT, INSERT, UPDATE, DELETE ON student_management.* TO 'sms_app'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Start the API:

```powershell
npm run dev
```

The server verifies its database connection before listening on port 5001.

## Endpoints

Base URL: `http://localhost:5001`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API and database health |
| GET | `/api/students` | List students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Register a student |
| PUT | `/api/students/:id` | Update provided student fields |
| DELETE | `/api/students/:id` | Delete a student |

### POST example JSON

```json
{
  "full_name": "Sample Student",
  "email": "sample.student@example.com",
  "phone": "9876543210",
  "gender": "Other",
  "course": "B.Tech",
  "department": "AI & DS",
  "college_name": "Example College",
  "state": "Tamil Nadu",
  "city": "Coimbatore"
}
```

All nine fields are required for POST. PUT accepts one or more of these fields. Email must be unique.

## Postman
Import `postman/Student-Management-REST-API.postman_collection.json`. Set collection variable `baseUrl` to `http://localhost:5001`. Run the health request first, then test CRUD endpoints. The create request saves the returned student ID to a collection variable for subsequent requests.

## Notes
- This assignment API is a standalone learning/demo API and currently does not implement admin authentication. Do not expose it publicly or use real student personal data without adding authentication and authorization.
- The existing Flask API and Next.js app are not replaced or edited by this addition.
