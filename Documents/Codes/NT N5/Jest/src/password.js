function getPasswordStrength(password) {
  if (typeof password !== "string") {
    throw new Error("Password must be a string");
  }

  if (password.length < 8) {
    return "weak";
  }

  if (/\d/.test(password)) {
    return "strong";
  }

  return "medium";
}

module.exports = {
  getPasswordStrength,
};