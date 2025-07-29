# Time2Study

Welcome to **Time2Study**, an advanced online learning platform built with React and Firebase, offering a dynamic system for students, tutors, and admins. This app allows learners to book sessions (including free ones), while tutors can create and manage sessions, and admins control everything from approvals to assigning roles.

🌐 Live Website: [https://cozy-croquembouche-05ee2c.netlify.app](https://cozy-croquembouche-05ee2c.netlify.app)
📦 Server GitHub Repo: [b11a12-server-side-mohammad-oli56](https://github.com/Programming-Hero-Web-Course4/b11a12-server-side-mohammad-oli56)
📁 Client GitHub Repo: [Client Repo](https://github.com/mohammad-oli56)
📧 Developer: [olimohammad286@gmail.com](mailto:olimohammad286@gmail.com)

---

## 📌 Features Overview

### 🧑‍🎓 Student Portal

* Register and login securely (Firebase Auth).
* Book free and paid sessions.
* Request to become a tutor (admin approval required).
* Dashboard:

  * View booked sessions.
  * View uploaded materials.
  * Create, edit, and manage personal notes.

### 🧑‍🏫 Tutor Portal

* Create sessions (without setting fees — admin sets them).
* View all sessions created by self.
* Upload study materials for students.
* View uploaded materials.
* Session status tracking (approved, rejected, pending).
* Re-submit rejected sessions for admin review.

### 🛡️ Admin Portal

* View and manage all users.
* Approve or reject tutor requests.
* Assign tutor roles to students.
* Manage all sessions:

  * Approve or reject tutor-created sessions.
  * Assign fees to sessions.
* Edit or delete any session or user.

---

## 🚀 Tech Stack

### Frontend:

* React 19
* React Router 7
* Tailwind CSS 4 + DaisyUI
* Firebase Auth
* Axios
* React Hook Form
* AOS for animations
* React Toastify for notifications
* Stripe integration (via React Stripe JS)
* SweetAlert2

### Backend:

* Express.js
* MongoDB
* JWT (JSON Web Token)
* Stripe Payment Gateway
* RESTful API architecture

---

## 🧑‍💻 Local Setup Guide

### Prerequisites

* Node.js & npm
* MongoDB Atlas Account
* Firebase Project

### 1. Clone the Repositories

```bash
# Client
https://github.com/mohammad-oli56/your-client-repo-name

# Server
https://github.com/Programming-Hero-Web-Course4/b11a12-server-side-mohammad-oli56
```

### 2. Client Setup

```bash
cd your-client-folder
npm install
npm run dev
```

### 3. Server Setup

```bash
cd your-server-folder
npm install
# Create a .env file and configure MongoDB URI, Firebase config, Stripe key
npm run dev
```

---

## 🔐 Environment Variables (Server-side)

```
PORT=5000
MONGO_URI=your_mongodb_uri
FIREBASE_SERVICE_ACCOUNT=your_firebase_admin_credentials
STRIPE_KEY=your_stripe_secret_key
JWT_SECRET=your_jwt_secret
```

---

## 📁 Folder Structure (Client)

```
src/
├── components/        # Reusable UI components
├── pages/             # Route-specific pages
├── hooks/             # Custom React hooks (e.g., useRole)
├── context/           # Auth context and provider
├── routes/            # Route definitions
├── assets/            # Images and animations
└── utils/             # Utility functions
```

---

## ✨ Credits

* Developed by **Mohammad Oli**
* Contact: [olimohammad286@gmail.com](mailto:olimohammad286@gmail.com)

---

## 📜 License

This project is for educational use and follows the fair usage policy under the Programming Hero B11A12 assignment terms.

---

Feel free to ⭐ the repo and contribute if you find it useful!
