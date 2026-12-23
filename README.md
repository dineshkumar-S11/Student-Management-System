# Student Management System

A full-stack web application designed to simplify student registration and administrative student record management.

## Live Demo

🌐 **Application:** https://student-management-system-g3q90c5ps-dineshkumar-s11.vercel.app/

## Overview

The Student Management System provides a centralized platform for collecting student registrations and managing student information through an administrator dashboard.

Students can register through a public registration portal, while administrators can securely access the dashboard to view, search, edit, and delete student records.

## Features

- Secure administrator login.
- Public student registration portal.
- Student registration success confirmation.
- Admin dashboard with student statistics.
- View all registered students.
- Search student records.
- Edit student information.
- Delete student records.
- MySQL-compatible cloud database integration.
- Responsive dark-themed user interface.

## Technology Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Python
- Flask
- REST API

**Database**
- MySQL-compatible TiDB Cloud

**Deployment**
- Vercel – Frontend
- Render – Backend
- TiDB Cloud – Database

## Application Architecture

```text
              Student / Admin
                     |
                     v
              Next.js Frontend
                  (Vercel)
                     |
                     v
                Flask REST API
                  (Render)
                     |
                     v
             TiDB Cloud Database
```

## Main Modules

### 1. Student Registration
Students can submit their personal, academic and contact information through the public registration form.

### 2. Admin Authentication
Only authorized administrators can access the management dashboard.

### 3. Student Management
Administrators can view, search, update and delete student records.

### 4. Dashboard
Displays student statistics, department information and recent registrations.

## Local Setup

### Prerequisites
- Node.js
- Python 3.12+
- MySQL-compatible database
- Git

##  Project outputs

### Student Registration
![Student Registration](registration_page.png)

### Admin Dashboard
![Admin Dashboard](admin-dashboard.png)

### All Students
![All Students](all-students.png)

### Clone the repository

```bash
git clone https://github.com/dineshkumar-S11/Student-Management-System.git
cd Student-Management-System
```

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

Create and activate a Python virtual environment, install the backend requirements, and configure the required environment variables using the project's environment example file.

Start the Flask backend using the startup command configured in the backend project.

**Note:** Database credentials and administrator secrets must be configured privately. Never commit real `.env` files or passwords to GitHub.

## Future Improvements

- Student profile management.
- Export student records.
- Advanced filtering and reporting.
- Improved dashboard analytics.

## Author

**Dinesh Kumar D**

## License

This project is licensed under the MIT License.
 - Design and Code is Copyright &copy; <a href="https://shadcnstudio.com/" target="_blank">ShadcnStudio</a>
 - Licensed cover under [MIT]
 - Distributed by <a href="https://themewagon.com" target="_blank">ThemeWagon</a>
