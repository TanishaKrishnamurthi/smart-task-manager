// // Dummy initial data
// let tasks = [
//     {
//         id: 1,
//         title: "Submit Project Proposal",
//         description: "Finish the documentation and send it to the manager.",
//         priority: "High",
//         status: "Pending",
//         date: "2023-10-25"
//     },
//     {
//         id: 2,
//         title: "Weekly Team Meeting",
//         description: "Discuss the progress of the task management system.",
//         priority: "Medium",
//         status: "Completed",
//         date: "2023-10-24"
//     }
// ];

// // Select DOM elements
// const taskContainer = document.getElementById('task-container');
// const addTaskForm = document.getElementById('add-task-form');

// // Function to render tasks
// function renderTasks() {
//     taskContainer.innerHTML = '';
    
//     tasks.forEach(task => {
//         const taskCard = document.createElement('div');
//         taskCard.className = `task-card ${task.priority}`;
        
//         taskCard.innerHTML = `
//             <span class="status-badge">${task.status}</span>
//             <h4>${task.title}</h4>
//             <p>${task.description}</p>
//             <div class="task-meta">
//                 <span>Priority: <strong>${task.priority}</strong></span> | 
//                 <span>Date: ${task.date}</span>
//             </div>
//             <div class="task-actions">
//                 <button class="btn-sm btn-complete" onclick="toggleComplete(${task.id})">
//                     ${task.status === 'Completed' ? 'Undo' : 'Complete'}
//                 </button>
//                 <button class="btn-sm btn-edit" onclick="editTask(${task.id})">Edit</button>
//                 <button class="btn-sm btn-delete" onclick="deleteTask(${task.id})">Delete</button>
//             </div>
//         `;
//         taskContainer.appendChild(taskCard);
//     });

//     updateAnalytics();
// }

// // Function to update analytics
// function updateAnalytics() {
//     const total = tasks.length;
//     const completed = tasks.filter(t => t.status === 'Completed').length;
//     const pending = total - completed;
//     const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

//     document.getElementById('total-tasks').innerText = total;
//     document.getElementById('completed-tasks').innerText = completed;
//     document.getElementById('pending-tasks').innerText = pending;
//     document.getElementById('completion-percent').innerText = percent + '%';
// }

// // Handle Form Submission (Add Task)
// if(addTaskForm) {
//     addTaskForm.addEventListener('submit', (e) => {
//         e.preventDefault();
        
//         const newTask = {
//             id: Date.now(), // Unique ID
//             title: document.getElementById('task-title').value,
//             description: document.getElementById('task-desc').value,
//             priority: document.getElementById('task-priority').value,
//             status: "Pending",
//             date: new Date().toLocaleDateString()
//         };

//         tasks.push(newTask);
//         renderTasks();
//         addTaskForm.reset();
//     });
// }

// // Function to delete task
// function deleteTask(id) {
//     if(confirm("Are you sure you want to delete this task?")) {
//         tasks = tasks.filter(task => task.id !== id);
//         renderTasks();
//     }
// }

// // Function to toggle status
// function toggleComplete(id) {
//     tasks = tasks.map(task => {
//         if(task.id === id) {
//             task.status = task.status === 'Pending' ? 'Completed' : 'Pending';
//         }
//         return task;
//     });
//     renderTasks();
// }

// // Function to edit task (Placeholder)
// function editTask(id) {
//     const task = tasks.find(t => t.id === id);
//     alert("Edit feature for: " + task.title + "\n(In a full app, this would open a modal with pre-filled data)");
// }

// // Initial render
// document.addEventListener('DOMContentLoaded', renderTasks);