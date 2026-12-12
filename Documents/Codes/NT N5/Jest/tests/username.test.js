const { isValidUsername, normalizeUsername } = require("../src/username");

describe("isValidUsername", () => {
  test("accepts valid username 'ali_dev'", () => {
    expect(isValidUsername("ali_dev")).toBeTruthy();
  });

  test("rejects 2-character username", () => {
    expect(isValidUsername("ab")).toBeFalsy();
  });

  test("rejects 16-character username", () => {
    expect(isValidUsername("a".repeat(16))).toBeFalsy();
  });

  test("rejects username containing spaces", () => {
    expect(isValidUsername("ali dev")).toBeFalsy();
  });

  test("rejects empty string username", () => {
    expect(isValidUsername("")).toBeFalsy();
  });
});

describe("normalizeUsername", () => {
  test("trims spaces and converts '  AliDev ' to 'alidev'", () => {
    expect(normalizeUsername("  AliDev ")).toBe("alidev");
  });

  test("returns normalized string with length 6", () => {
    expect(normalizeUsername("  AliDev ")).toHaveLength(6);
  });

  test("converts uppercase letters to lowercase", () => {
    expect(normalizeUsername("USER_NAME")).toBe("user_name");
  });
});