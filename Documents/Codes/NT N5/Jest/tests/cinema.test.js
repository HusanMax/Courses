const { canWatch } = require("../src/cinema");

describe("canWatch", () => {
  test("allows 18-year-old viewer for 18+ movie", () => {
    expect(canWatch(18, 18)).toBe(true);
  });

  test("does not allow 17-year-old viewer for 18+ movie", () => {
    expect(canWatch(17, 18)).toBe(false);
  });

  test("allows 12-year-old viewer for 12+ movie at boundary", () => {
    expect(canWatch(12, 12)).toBe(true);
  });

  test("allows 5-year-old child for 0+ movie", () => {
    expect(canWatch(5, 0)).toBe(true);
  });

  test("does not allow underage viewer using .not", () => {
    expect(canWatch(15, 18)).not.toBe(true);
  });

  test("throws Error('Invalid age') when age is negative", () => {
    expect(() => canWatch(-1, 12)).toThrow("Invalid age");
  });
});