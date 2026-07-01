# User Management System - Frontend

React + Vite + Tailwind CSS + Axios se bana simple frontend, jo tumhare
Express + MongoDB backend ke saath kaam karta hai.

## Features

- **Landing Page** - Attractive intro page with feature highlights
- **Signup / Login** - JWT based authentication
- **Dashboard** - Har logged-in user apni profile dekh/edit kar sakta hai
- **Admin Panel** - Sirf "admin" role wale user hi sabhi users ko dekh,
  edit aur delete kar sakte hain (role-based access)

## Folder Structure

```
src/
  api/
    axios.js          -> Axios instance (backend se connect karne ke liye)
  context/
    AuthContext.jsx   -> Login state pure app me manage karta hai
  components/
    Navbar.jsx         -> Top navigation bar
    ProtectedRoute.jsx -> Login/Admin check karne wala wrapper
  pages/
    Landing.jsx        -> Home page
    Login.jsx
    Signup.jsx
    Dashboard.jsx       -> Normal user profile page
    AdminPanel.jsx      -> Admin ka users table + edit/delete
  App.jsx               -> Saari routes yahan define hain
  main.jsx              -> App ka entry point
```

## Setup Kaise Karein

### 1. Backend chalao (pehle ye zaruri hai)

```bash
cd Backend
npm install
npm run dev
```

Backend `http://localhost:5000` pe chalega. Make sure MongoDB bhi chal
raha ho (`.env` me `MONGO_URI` set hai).

### 2. Frontend chalao

```bash
cd frontend
npm install
npm run dev
```

Frontend `http://localhost:5173` pe khulega (Vite ka default port).
Backend ke `server.js` me CORS `http://localhost:5173` ke liye already
allow kiya gaya hai, isliye alag se kuch change karne ki zarurat nahi.

## Important Notes

- Backend ka base URL `src/api/axios.js` file me set hai:
  `http://localhost:5000/api/users`. Agar backend ka port badle to yahan
  bhi update karna hoga.
- Login/Signup ke baad `accessToken`, `refreshToken` aur `user` data
  browser ke `localStorage` me save hota hai, taaki page refresh hone par
  bhi login state bana rahe.
- Sirf `role: "admin"` wale users hi `/admin` route access kar sakte hain.
  Baaki normal `user` role wale sirf apna `/dashboard` dekh sakte hain.
- Agar `accessToken` expire ho jaye (1 hour baad, `.env` me
  `JWT_EXPIRES_IN=1h` set hai), to protected API calls fail ho jayengi
  aur user ko dobara login karna padega (simple approach, beginner ke
  liye asaan rakha hai).
