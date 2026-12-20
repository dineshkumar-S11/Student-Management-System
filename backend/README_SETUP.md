# Student Management System — local database setup

## 1. Create the database and table
Open MySQL Workbench and connect using your existing **Local instance MySQL80** connection. Run the SQL in `backend/schema.sql` (or paste it into a new query tab and execute it). This creates the `student_management` database and `students` table.

## 2. Create a dedicated app user (recommended)
Since Workbench already connects using its saved credentials, you do not need to know or type the root password again. In the same Workbench query tab, run the following after choosing your own strong password:

```sql
CREATE USER IF NOT EXISTS 'sms_app'@'127.0.0.1' IDENTIFIED BY 'ChooseYourOwnStrongPassword';
GRANT SELECT, INSERT, UPDATE, DELETE ON student_management.* TO 'sms_app'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Replace `ChooseYourOwnStrongPassword` with a password you choose. Do not share it or commit it to Git.

## 3. Configure the Flask API
Open PowerShell in the `backend` folder and run:

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python configure_backend.py
```

Enter `sms_app` when asked for the username and the password you chose above. The script verifies the database/table connection and saves credentials to `backend/.env` (ignored by Git).

## 4. Start the Flask API
Run `start_backend.bat`, or with the virtual environment active run:

```powershell
python app.py
```

Verify in a browser: http://127.0.0.1:5000/api/health

A successful response contains `"status":"ok"`.

## 5. Start the Next.js website
Open a second terminal in the project root:

```powershell
npm install
npm run dev
```

Admin dashboard: http://localhost:3000/dashboard/orders

Public student registration portal: http://localhost:3000/student-registration

## Notes
- Students register through the public portal. The admin dashboard only lists, searches, edits and deletes student records.
- Keep MySQL and Flask running while the website uses live student records.
- If Workbench cannot connect to MySQL80, start the MySQL80 Windows service first.


## Administrator login configuration

The dashboard is administrator-only. In `backend/.env`, configure these values (do not commit this file):

```env
ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD=use-a-long-unique-password
ADMIN_TOKEN_SECRET=paste-a-long-random-secret-here
```

Generate a random token secret in PowerShell with:

```powershell
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Restart the Flask backend after changing `.env`. Students use `/student-registration`; successful submissions go to `/registration-success` and do not open the admin dashboard. Only the configured administrator can sign in at `/pages/auth/login`.
