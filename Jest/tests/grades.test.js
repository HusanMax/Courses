const { getAverage, getGrade } = require("../src/grades");

describe("getAverage", () => {
  test("returns 90 for [80, 90, 100]", () => {
    expect(getAverage([80, 90, 100])).toBe(90);
  });

  test("returns 0 for empty array", () => {
    expect(getAverage([])).toBe(0);
  });

  test("calculates decimal average properly", () => {
    expect(getAverage([70, 80])).toBe(75);
  });
});

describe("getGrade", () => {
  test("returns 'A' for boundary score 90", () => {
    expect(getGrade(90)).toBe("A");
  });

  test("returns 'B' for boundary score 89", () => {
    expect(getGrade(89)).toBe("B");
  });

  test("returns 'B' for boundary score 80", () => {
    expect(getGrade(80)).toBe("B");
  });

  test("returns 'C' for boundary score 79", () => {
    expect(getGrade(79)).toBe("C");
  });

  test("returns 'D' for boundary score 60", () => {
    expect(getGrade(60)).toBe("D");
  });

  test("returns 'F' for boundary score 59", () => {
    expect(getGrade(59)).toBe("F");
  });

  test("throws Error('Invalid score') for score 101", () => {
    expect(() => getGrade(101)).toThrow("Invalid score");
  });

  test("throws Error('Invalid score') for score -1", () => {
    expect(() => getGrade(-1)).toThrow("Invalid score");
  });
});