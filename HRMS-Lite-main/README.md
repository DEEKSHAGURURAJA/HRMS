# HRMS Lite - Human Resource Management System

## Author
Deeksha Gururaja

A lightweight HR Management System that allows an admin to manage employee records and track daily attendance.

## Live Demo

- **Frontend:** https://hrms-lite-green-two.vercel.app
- **Backend API:** https://hrms-lite-dkie.onrender.com

## Tech Stack

- **Frontend:** Next.js, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (Frontend), Render (Backend)

## Features

- Add, view and delete employees
- Mark daily attendance (Present/Absent)
- View attendance records per employee
- Present/Absent day count per employee
- Dashboard with summary stats
- Dark/Light mode toggle

## Project Structure
```
hrms-lite/
├── backend/
│   ├── models/
│   │   ├── Employee.js
│   │   └── Attendance.js
│   ├── routes/
│   │   ├── employeeRoutes.js
│   │   └── attendanceRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── app/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── employees/
    │   │   └── page.js
    │   ├── attendance/
    │   │   └── page.js
    │   ├── layout.js
    │   └── page.js
    └── package.json
```

## Run Locally

### Backend
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend folder:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| POST | /api/employees | Add new employee |
| DELETE | /api/employees/:id | Delete employee |
| POST | /api/attendance | Mark attendance |
| GET | /api/attendance/:employeeId | Get attendance records |

## Assumptions & Limitations

- Single admin user, no authentication required
- Leave management and payroll are out of scope
- Free tier on Render may cause 50 second cold start delay on first request
