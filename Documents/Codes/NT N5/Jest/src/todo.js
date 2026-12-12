function addTask(tasks, task) {
  if (typeof task !== "string" || task.trim() === "") {
    throw new Error("Task cannot be empty");
  }

  return [...tasks, task];
}

function removeTask(tasks, task) {
  return tasks.filter((item) => item !== task);
}

module.exports = {
  addTask,
  removeTask,
};