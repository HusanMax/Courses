const { findUserByName, getPhone, getEmails } = require("../src/users");

const sampleUsers = [
  { id: 1, name: "Ali", email: "ali@mail.uz", phone: "+998901234567" },
  { id: 2, name: "Vali", email: "vali@mail.uz" },
];

describe("findUserByName", () => {
  test("returns matching user object using toEqual", () => {
    expect(findUserByName(sampleUsers, "Ali")).toEqual({
      id: 1,
      name: "Ali",
      email: "ali@mail.uz",
      phone: "+998901234567",
    });
  });

  test("returns null when user is not found", () => {
    expect(findUserByName(sampleUsers, "Sardor")).toBeNull();
  });

  test("returns null when searching in empty list", () => {
    expect(findUserByName([], "Ali")).toBeNull();
  });
});

describe("getPhone", () => {
  test("returns phone number when user has phone", () => {
    expect(getPhone(sampleUsers[0])).toBe("+998901234567");
  });

  test("returns undefined when phone property is missing", () => {
    expect(getPhone(sampleUsers[1])).toBeUndefined();
  });

  test("returns undefined when user object is empty", () => {
    expect(getPhone({})).toBeUndefined();
  });
});

describe("getEmails", () => {
  test("contains 'ali@mail.uz' and has expected length", () => {
    const emails = getEmails(sampleUsers);
    expect(emails).toContain("ali@mail.uz");
    expect(emails).toHaveLength(2);
  });

  test("returns empty array for empty users list", () => {
    expect(getEmails([])).toEqual([]);
  });

  test("does not contain non-existent email", () => {
    const emails = getEmails(sampleUsers);
    expect(emails).not.toContain("unknown@mail.uz");
  });
});