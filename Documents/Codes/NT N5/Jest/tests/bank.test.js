const { withdraw } = require("../src/bank");

describe("withdraw", () => {
  test("returns 380000 when withdrawing 120000 from 500000", () => {
    expect(withdraw(500000, 120000)).toBe(380000);
  });

  test("returns 0 when withdrawing the entire balance", () => {
    expect(withdraw(500000, 500000)).toBe(0);
  });

  test("throws Error('Insufficient funds') when amount exceeds balance", () => {
    expect(() => withdraw(100000, 150000)).toThrow("Insufficient funds");
  });

  test("throws Error('Invalid amount') when amount is 0", () => {
    expect(() => withdraw(500000, 0)).toThrow("Invalid amount");
  });

  test("throws Error('Invalid amount') when amount is negative", () => {
    expect(() => withdraw(500000, -20000)).toThrow("Invalid amount");
  });

  test("result is never less than 0", () => {
    const result = withdraw(250000, 250000);
    expect(result).toBeGreaterThanOrEqual(0);
  });
});