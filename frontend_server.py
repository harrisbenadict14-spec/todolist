<!DOCTYPE html>
<html>
<head>
    <title>To-Do App</title>
    <style>
        body {
            font-family: Arial;
            background: #0f172a;
            color: white;
            text-align: center;
        }
        input, button {
            padding: 10px;
            margin: 5px;
        }
        .task {
            background: #1e293b;
            padding: 10px;
            margin: 10px;
            border-radius: 8px;
        }
    </style>
</head>
<body>

<h1>To-Do App</h1>

<input id="taskInput" placeholder="Enter task">
<button onclick="addTask()">Add</button>

<div id="taskList"></div>

<script>
const API = "http://127.0.0.1:5000/tasks";

async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            ${task.title} (${task.priority})
            <button onclick="completeTask(${task.id})">Done</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        list.appendChild(div);
    });
}

async function addTask() {
    const title = document.getElementById("taskInput").value;

    await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title: title, priority: "Medium"})
    });

    loadTasks();
}

async function completeTask(id) {
    await fetch(`${API}/${id}`, {method: "PUT"});
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API}/${id}`, {method: "DELETE"});
    loadTasks();
}

loadTasks();
</script>

</body>
</html>
