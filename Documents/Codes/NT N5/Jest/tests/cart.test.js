const { getCartTotal, isFreeDelivery } = require("../src/cart");

describe("getCartTotal", () => {
  test("returns 40000 for [10000, 25000, 5000]", () => {
    expect(getCartTotal([10000, 25000, 5000])).toBe(40000);
  });

  test("returns 0 when cart is empty", () => {
    expect(getCartTotal([])).toBe(0);
  });

  test("returns total greater than 0 for non-empty positive prices", () => {
    expect(getCartTotal([10000, 25000, 5000])).toBeGreaterThan(0);
  });

  test("throws Error('Invalid price') when a negative price is present", () => {
    expect(() => getCartTotal([10000, -500])).toThrow("Invalid price");
  });
});

describe("isFreeDelivery", () => {
  test("returns false for boundary value 99999", () => {
    expect(isFreeDelivery(99999)).toBe(false);
  });

  test("returns true for boundary value 100000", () => {
    expect(isFreeDelivery(100000)).toBe(true);
  });

  test("returns true when total is greater than 100000", () => {
    expect(isFreeDelivery(150000)).toBe(true);
  });
});