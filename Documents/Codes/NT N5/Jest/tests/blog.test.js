const { createSlug, formatFullName } = require("../src/blog");

describe("createSlug", () => {
  test("converts normal title to lowercase hyphenated slug", () => {
    expect(createSlug("Hello World")).toBe("hello-world");
  });

  test("trims outer spaces and collapses multiple spaces in ' Hello World Tashkent '", () => {
    expect(createSlug(" Hello World Tashkent ")).toBe("hello-world-tashkent");
  });

  test("contains '-' and does not contain spaces", () => {
    const slug = createSlug("Hello World Tashkent");
    expect(slug).toContain("-");
    expect(slug).not.toContain(" ");
  });

  test("throws Error('Title is required') for empty title", () => {
    expect(() => createSlug("   ")).toThrow("Title is required");
  });
});

describe("formatFullName", () => {
  test("formats 'aLI' and 'VALIYEV' into 'Ali Valiyev'", () => {
    expect(formatFullName("aLI", "VALIYEV")).toBe("Ali Valiyev");
  });

  test("normalizes 'ALI', 'ali', and 'aLi' to 'Ali'", () => {
    expect(formatFullName("ALI", "test")).toBe("Ali Test");
    expect(formatFullName("ali", "test")).toBe("Ali Test");
    expect(formatFullName("aLi", "test")).toBe("Ali Test");
  });

  test("throws Error('Name is required') when first or last name is empty", () => {
    expect(() => formatFullName("", "Valiyev")).toThrow("Name is required");
    expect(() => formatFullName("Ali", "  ")).toThrow("Name is required");
  });
});