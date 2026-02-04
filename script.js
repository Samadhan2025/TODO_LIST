const todayTasks = document.getElementById("todayTasks");
const futureTasks = document.getElementById("futureTasks");
const completedTasks = document.getElementById("completedTasks");

function addTask() {
    const name = document.getElementById("taskName").value.trim();
    const deadline = document.getElementById("deadline").value;
    const priority = document.getElementById("priority").value;

    // Validation
    if (!name || !deadline || !priority) {
        alert("Please fill all fields");
        return;
    }

    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    taskDiv.innerHTML = `
    <span>${name}</span>
    <span>${deadline}</span>
    <span>Priority: ${priority}</span>
    <div>
      <button onclick="completeTask(this)">✔</button>
      <button onclick="deleteTask(this)">🗑</button>
    </div>
  `;

    const today = new Date().toISOString().split("T")[0];

    if (deadline === today) {
        todayTasks.appendChild(taskDiv);
    } else {
        futureTasks.appendChild(taskDiv);
    }

    clearInputs();
}

function completeTask(button) {
    const task = button.parentElement.parentElement;
    task.classList.add("completed");

    // Remove action buttons except delete
    task.querySelector("div").innerHTML = `
    <button onclick="deleteTask(this)">🗑</button>
  `;

    completedTasks.appendChild(task);
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}

function clearInputs() {
    document.getElementById("taskName").value = "";
    document.getElementById("deadline").value = "";
    document.getElementById("priority").value = "";
}
