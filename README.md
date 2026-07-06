# UserHub

UserHub is a simple **User Management System** built with the **MERN Stack**. It allows users to register, log in securely, and manage user information through a clean and responsive interface.

## 🚀 Features

- User Registration & Login
- JWT Authentication
- Password Encryption (bcrypt)
- User Profile Management
- Admin User Management (CRUD)
- Protected Routes
- Responsive UI

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## 📂 Project Structure

```
UserHub/
├── client/
├── server/
├── README.md
└── .gitignore
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/UserHub.git
cd UserHub
```

Install dependencies:

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

## 🔑 Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## ▶️ Run the Project

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

## 📌 Future Improvements

- Email Verification
- Forgot Password
- Profile Image Upload
- User Roles
- Pagination

## 👨‍💻 Author

**Aman Patel**

⭐ If you like this project, give it a star on GitHub!
