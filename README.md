🧠 Day 17 – State Management Application (React)

A minimal task management application built using React Context API to demonstrate global state management without prop drilling, styled with a Stranger Things–inspired dark minimal UI.

📌 Problem Statement

Modern frontend applications often struggle with managing shared state across multiple components.
This project demonstrates how to handle global state in a clean and predictable way using React Context API, while keeping the UI minimal and focused.

🚀 Features

Global state management using React Context API

Add and delete tasks with instant UI updates

No prop drilling between components

Clean and minimal Stranger Things–inspired dark theme

Beginner-friendly and open-source–ready structure

🛠️ Tech Stack

React

Vite

JavaScript (ES6+)

CSS (Minimal Dark UI)

📁 Project Structure
src/
├── context/
│   └── TaskContext.jsx
├── components/
│   ├── TaskInput.jsx
│   ├── TaskList.jsx
│   └── TaskItem.jsx
├── App.jsx
├── main.jsx
└── index.css

⚙️ How State Management Works

TaskContext holds the global state for tasks

TaskProvider wraps the application

Components consume state using a custom useTasks hook

Any state update automatically reflects across all components

This approach avoids prop drilling and improves scalability.

▶️ How to Run Locally
git clone <your-repo-url>
cd state-manager-app
npm install
npm run dev


Open http://localhost:5173 in your browser.

🧪 What This Project Teaches

How to manage shared state in React applications

How to structure medium-scale React projects

How to build reusable and maintainable components

How real open-source projects handle global state

🎯 Why This Project Matters for Open Source & GSoC

Many open-source projects rely on shared state and predictable data flow.
This project mirrors real-world patterns used in OSS React codebases and prepares contributors for state-related issues in larger applications.

📸 Preview

Minimal dark UI inspired by Stranger Things aesthetics (no copyrighted assets used).

📝 License

This project is open source and available under the MIT License.