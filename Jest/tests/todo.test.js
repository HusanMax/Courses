const { addTask, removeTask } = require("../src/todo");

describe("addTask", () => {
  test("increases array length by 1 and contains new task", () => {
    const original = ["Read book", "Write code"];
    const updated = addTask(original, "Test app");

    expect(updated).toHaveLength(original.length + 1);
    expect(updated).toContain("Test app");
  });

  test("does not mutate the original array", () => {
    const original = ["Read book"];
    addTask(original, "Write code");

    expect(original).toEqual(["Read book"]);
  });

  test("throws Error('Task cannot be empty') for empty or whitespace task", () => {
    expect(() => addTask(["Read book"], "   ")).toThrow("Task cannot be empty");
  });
});

describe("removeTask", () => {
  test("removes target task from returned array", () => {
    const original = ["Read book", "Write code"];
    const updated = removeTask(original, "Read book");

    expect(updated).not.toContain("Read book");
  });

  test("keeps length unchanged when task does not exist", () => {
    const original = ["Read book", "Write code"];
    const updated = removeTask(original, "Non-existent");

    expect(updated).toHaveLength(original.length);
  });

  test("does not mutate original array when removing task", () => {
    const original = ["Read book", "Write code"];
    removeTask(original, "Read book");

    expect(original).toEqual(["Read book", "Write code"]);
  });
});