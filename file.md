# 📁 Habit Tracker – File Structure

This document describes the complete file and folder structure for the **Habit Tracker** project built using **React, Node.js, Express, and MongoDB**.

---

## 📦 Root Directory
habit-tracker/
│
├── client/ # Frontend (React)
├── server/ # Backend (Node + Express)
├── checklist.md # Project checklist
├── file.md # File structure documentation
├── README.md # Project overview
├── .gitignore

yaml
Copy code

---

## 🖥️ Frontend – `/client`
client/
│
├── public/
│ └── index.html
│
├── src/
│ │
│ ├── components/ # Reusable UI components
│ │ ├── AddHabitForm.jsx
│ │ ├── HabitTable.jsx
│ │ ├── HabitRow.jsx
│ │ ├── ProgressBar.jsx
│ │ └── Navbar.jsx
│ │
│ ├── pages/ # Page-level components
│ │ └── Dashboard.jsx
│ │
│ ├── context/ # Global state management
│ │ └── HabitContext.jsx
│ │
│ ├── hooks/ # Custom React hooks
│ │ └── useHabits.js
│ │
│ ├── services/ # API communication
│ │ └── habitAPI.js
│ │
│ ├── utils/ # Helper functions
│ │ └── calculateProgress.js
│ │
│ ├── styles/ # CSS files
│ │ ├── global.css
│ │ ├── table.css
│ │ └── form.css
│ │
│ ├── App.jsx # Root component
│ ├── main.jsx # App entry point
│ └── index.css
│
├── package.json
└── vite.config.js / webpack.config.js

yaml
Copy code

---

## 🌐 Backend – `/server`
server/
│
├── config/ # Configuration files
│ └── db.js # Database connection
│
├── models/ # Database schemas
│ └── Habit.js
│
├── controllers/ # Business logic
│ └── habitController.js
│
├── routes/ # API routes
│ └── habitRoutes.js
│
├── middleware/ # Custom middleware
│ └── errorHandler.js
│
├── utils/ # Helper utilities
│ └── validateHabit.js
│
├── server.js # Server entry point
├── package.json
└── .env # Environment variables

yaml
Copy code

---

## 🗂️ Key Files Description

### Frontend
- **HabitTable.jsx** → Tabular view of habits
- **HabitRow.jsx** → Individual habit row with interactive checkboxes
- **AddHabitForm.jsx** → User input form for new habits
- **HabitContext.jsx** → Global habit state and logic

### Backend
- **Habit.js** → MongoDB schema for habits
- **habitRoutes.js** → REST API endpoints
- **habitController.js** → CRUD logic
- **db.js** → MongoDB connection setup

---

## 🎯 Notes
- Supports **15–20+ habits**
- User-defined habits only
- Interactive tabular layout
- Scalable for authentication and analytics
- Portfolio-ready structure

---

## 🚀 Future Expansion
- Authentication (`auth/` folder)
- Notifications service
- Analytics module
- Mobile app version

---