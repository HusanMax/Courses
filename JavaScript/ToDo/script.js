
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks yet. Add your first task!";
    taskList.append(empty);
    return;
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "task completed" : "task";
    li.dataset.id = task.id;

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const doneBtn = document.createElement("button");
    doneBtn.className = "done";
    doneBtn.dataset.action = "done";
    doneBtn.textContent = task.completed ? "Undo" : "Done";

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.dataset.action = "edit";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.textContent = "Delete";

    actions.append(doneBtn, editBtn, deleteBtn);
    li.append(span, actions);

    taskList.append(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    taskInput.focus();
    return;
  }

  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
}

function handleTaskAction(event) {
  const button = event.target.closest("button");

  if (!button) return;

  const li = button.closest(".task");
  const id = Number(li.dataset.id);
  const action = button.dataset.action;

  const task = tasks.find((task) => task.id === id);

  if (action === "done") {
    task.completed = !task.completed;
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== id);
  }

  if (action === "edit") {
    const newText = prompt("Edit your task:", task.text);

    if (newText === null) return;

    if (newText.trim() === "") return;

    task.text = newText.trim();
  }

  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", handleTaskAction);

renderTasks();
