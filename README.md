Reactify Dashboard

📌 Project Overview

Reactify Dashboard is a single-page frontend application built using React to demonstrate core React concepts such as state management, side effects, form handling, and dynamic UI updates.
This project is designed as part of the React Developer Intern Assignment and focuses entirely on frontend development.

🎯 Objectives

This project showcases proficiency in:

React Hooks (useState, useEffect, useReducer)

LocalStorage data persistence

Controlled forms & validation

Dynamic UI updates

Component modularity & clean folder structure

Real-time filtering, progress tracking, and search highlighting

🛠️ Tech Stack

React (Vite)

JavaScript (ES6+)

Tailwind CSS

LocalStorage API

Node.js (v18+)

✨ Features Implemented
✅ Task 1: Enhanced Todo App

Add, delete, and complete tasks

Filter tasks (All / Active / Completed)

Task priority handling

Persistent data using LocalStorage

✅ Task 2: Form Handling & Validation

Controlled input fields

Inline validation messages

Email validation using Regex

Password visibility toggle

✅ Task 3: Multi-Input Progress Bar

Dynamic progress bars

Real-time updates

Color-coded progress indication

Main progress calculated from sub-inputs

✅ Task 4: Advanced Countdown Timer

Start, pause, resume, and reset timer

Millisecond precision

Timer state persists on page refresh

Interval cleanup to prevent memory leaks

✅ Task 5: Live Search with Highlighting

Real-time search filtering

Highlighted matching text

Result count display

📁 Project Structure
src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
└── main.jsx
⚙️ Installation & Setup
Prerequisites

Node.js v18 or higher

npm or yarn

Steps to Run Locally
# Clone the repository
git clone https://github.com/your-username/react-frontend-essentials.git


# Navigate to the project folder
cd react-frontend-essentials


# Install dependencies
npm install


# Start development server
npm run dev

Open your browser and visit:

http://localhost:5173
