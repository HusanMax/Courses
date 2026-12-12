function findUserByName(users, name) {
  const user = users.find((item) => item.name === name);
  return user || null;
}

function getPhone(user) {
  if (!user || !user.phone) {
    return undefined;
  }

  return user.phone;
}

function getEmails(users) {
  if (!Array.isArray(users) || users.length === 0) {
    return [];
  }

  return users.map((user) => user.email);
}

module.exports = {
  findUserByName,
  getPhone,
  getEmails,
};