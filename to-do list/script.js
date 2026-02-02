const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = taskInput.value.trim();
    const dateTime = dateInput.value;

    if (taskText === "") return;

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerHTML = `<span>${taskText}</span>
                          <small>${dateTime ? new Date(dateTime).toLocaleString() : ""}</small>`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete";
    completeBtn.textContent = "Done";
    completeBtn.onclick = () => li.classList.toggle("completed");

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
        const newTask = prompt("Edit task:", taskText);
        if (newTask) taskInfo.querySelector("span").textContent = newTask;
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Del";
    deleteBtn.onclick = () => li.remove();

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(taskInfo, actions);
    taskList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
}
