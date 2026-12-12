function createSlug(title) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required");
  }

  return title.trim().toLowerCase().replace(/\s+/g, "-");
}

function capitalizeWord(word) {
  const clean = word.trim().toLowerCase();
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function formatFullName(firstName, lastName) {
  if (
    typeof firstName !== "string" ||
    typeof lastName !== "string" ||
    firstName.trim() === "" ||
    lastName.trim() === ""
  ) {
    throw new Error("Name is required");
  }

  return `${capitalizeWord(firstName)} ${capitalizeWord(lastName)}`;
}

module.exports = {
  createSlug,
  formatFullName,
};