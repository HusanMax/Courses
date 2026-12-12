const { getPasswordStrength } = require("../src/password");

describe("getPasswordStrength", () => {
  test("returns 'weak' for 'abc12'", () => {
    expect(getPasswordStrength("abc12")).toBe("weak");
  });

  test("returns 'medium' for 'abcdefgh'", () => {
    expect(getPasswordStrength("abcdefgh")).toBe("medium");
  });

  test("returns 'strong' for 'abcdefg1'", () => {
    expect(getPasswordStrength("abcdefg1")).toBe("strong");
  });

  test("returns 'weak' for 7-character boundary password", () => {
    expect(getPasswordStrength("abcdef1")).toBe("weak");
  });

  test("returns 'medium' for 8-character password without digits", () => {
    expect(getPasswordStrength("abcdefgh")).toBe("medium");
  });

  test("returns 'weak' for empty string", () => {
    expect(getPasswordStrength("")).toBe("weak");
  });

  test("throws Error('Password must be a string') when number is passed", () => {
    expect(() => getPasswordStrength(12345678)).toThrow(
      "Password must be a string"
    );
  });
});