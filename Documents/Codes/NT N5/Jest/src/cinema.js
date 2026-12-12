function canWatch(age, minAge) {
  if (typeof age !== "number" || age < 0) {
    throw new Error("Invalid age");
  }

  return age >= minAge;
}

module.exports = {
  canWatch,
};