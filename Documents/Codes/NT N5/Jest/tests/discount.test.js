const { applyDiscount } = require("../src/discount");

describe("applyDiscount", () => {
  test("returns 150000 for price 200000 and 25% discount", () => {
    expect(applyDiscount(200000, 25)).toBe(150000);
  });

  test("keeps original price unchanged when discount is 0%", () => {
    expect(applyDiscount(120000, 0)).toBe(120000);
  });

  test("returns 0 when discount is 100%", () => {
    expect(applyDiscount(120000, 100)).toBe(0);
  });

  test("throws Error('Invalid percent') for percent 101", () => {
    expect(() => applyDiscount(100000, 101)).toThrow("Invalid percent");
  });

  test("throws Error('Invalid percent') for percent -5", () => {
    expect(() => applyDiscount(100000, -5)).toThrow("Invalid percent");
  });

  test("throws Error('Invalid price') when price is negative", () => {
    expect(() => applyDiscount(-1000, 10)).toThrow("Invalid price");
  });

  test("discounted price is less than or equal to original price", () => {
    const originalPrice = 100000;
    expect(applyDiscount(originalPrice, 15)).toBeLessThanOrEqual(originalPrice);
  });
});