# 🧑‍💼 Employee Management System with Authentication

A full-stack web application for managing employee records, featuring secure **User Authentication** (Login/Signup) and **CRUD operations** using **MongoDB**, **Express.js**, and **EJS**.

> 🔐 Built as part of an internship task. Users must log in to manage employee data.


---

## 🛠 Tech Stack

- **Frontend**: EJS Templates, HTML, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: Custom (Email + Password, hashed with bcrypt)
- **Session Handling**: express-session
- **Styling**: CSS

---

## 🚀 Features

- 📝 User Signup & Login (with password hashing)
- 🔐 Route protection (only logged-in users can access dashboard)
- ➕ Add new employees
- 🧾 View all employees
- ✏️ Edit employee details
- ❌ Delete employees
- 📦 Session management with `express-session`
- 📁 Organized MVC-style folder structure

---

## 📁 Folder Structure
```
PRODIGY_FS_02/
├── models/
│ ├── Employee.js
│ └── User.js
├── public/
│ └── style.css
├── templates/ # EJS views for auth
│ ├── login.ejs
│ └── signup.ejs
├── views/ # EJS views for employees
│ ├── index.ejs
│ ├── add.ejs
│ └── edit.ejs
├── app.js
├── package.json
└── README.md
```

---

## 📦 Installation

1. **Clone the Repository**
```bash
git clone https://github.com/modijiyash/PRODIGY_FS_02.git
cd PRODIGY_FS_02
