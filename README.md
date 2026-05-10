# Demo Video

To see the complete working and output of the Smart Task Manager project, watch the demo video below:

[Watch Project Demo Video](https://drive.google.com/file/d/1sbAKe8OmT3U_mjyZ0CIeVk1kA7hgs7dK/view?usp=sharing)

# Smart Task Manager

Smart Task Manager is a simple web-based task management application developed using Python Flask and SQLite.  
The project allows users to register, log in, add tasks, mark tasks as completed, and delete tasks.  
Each user can manage their own tasks separately.

---

# Features

- User Registration and Login
- Secure Session Management
- Add New Tasks
- Mark Tasks as Completed
- Delete Tasks
- User-specific Task Dashboard
- SQLite Database Integration
- REST API endpoint for task data retrieval in JSON format
- Simple and Responsive User Interface

---

# Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

---

# Project Structure

smart-task-manager/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
│
├── app.py
├── requirements.txt
└── taskmanager.db

---

# How to Run the Project

## Step 1: Download or Clone the Project

Download the project folder and open it in VS Code.

---

## Step 2: Install Required Libraries

Open terminal in VS Code and run:

pip install flask flask_sqlalchemy

---

## Step 3: Run the Application

In terminal, run:

python app.py

---

## Step 4: Open in Browser

After running the command, a local server link will appear like:

http://127.0.0.1:5000/

Open this link in your browser.

---

# How to Use

## Register

- Create a new account using username, email, and password.

## Login

- Login using registered email and password.

## Add Tasks

- Enter task title and click "Add Task".

## Complete Tasks

- Click the "Complete" button to mark a task as completed.

## Delete Tasks

- Click the "Delete" button to remove a task.

---

# Database

The project uses SQLite database (`taskmanager.db`) to store:

- User Accounts
- User Tasks
- Task Status

---

# Future Improvements

- Edit Task Feature
- Due Date and Priority Management
- Password Encryption
- Responsive Mobile Design
- Search and Filter Tasks

---
# Demo Video Explanation

The demo video demonstrates the complete workflow of the Smart Task Manager project.

In the video:

- The Flask application is started using the terminal.
- The project is opened in the browser using the local server link.
- A new user account is registered through the registration page.
- The user logs into the application using registered credentials.
- New tasks are added through the dashboard interface.
- Tasks are displayed dynamically for the logged-in user.
- A task is marked as completed using the "Complete" button.
- A task is removed using the "Delete" button.
- User-specific task management functionality is demonstrated.
- Database integration and task persistence are shown during application usage.

The video highlights the frontend, backend, database connectivity, and complete working flow of the application.

# Author

Tanisha Krishnamurthi
