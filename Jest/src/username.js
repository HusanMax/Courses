function isValidUsername(username) {
  if (typeof username !== "string" || username.length === 0) {
    return false;
  }

  if (username.includes(" ")) {
    return false;
  }

  return username.length >= 3 && username.length <= 15;
}

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

module.exports = {
  isValidUsername,
  normalizeUsername,
};