# 🔧 Task Manager - Backend (Node.js + Express + MongoDB)

This is the **backend API** for the MERN Stack Task Manager application.  
It handles all operations like creating, reading, updating, and deleting tasks using **Node.js**, **Express.js**, and **MongoDB**.

---

## 🚀 Features

- Create a new task (title, description, status)
- Get all tasks
- View task details by ID
- Update task (title, description, status)
- Delete a task
- MongoDB connection using Mongoose
- RESTful API architecture
- Robust error handling
- Environment-based configuration using `.env`

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- Dotenv
- CORS (Cross-Origin Resource Sharing)

---

## 📁 Folder Structure

```bash
task-manager-server/
├── controllers/
│   └── Task.controller.js
├── models/
│   └── Task.model.js
├── routes/
│   └── Task.route.js
├── .env
├── .gitignore
├── package.json
├── index.js
└── README.md

git clone https://github.com/sreevidhyaPS/task-manager-server.git

cd task-manager-server
