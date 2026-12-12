function applyDiscount(price, percent) {
  if (typeof price !== "number" || price < 0) {
    throw new Error("Invalid price");
  }

  if (typeof percent !== "number" || percent < 0 || percent > 100) {
    throw new Error("Invalid percent");
  }

  return Math.round((price * (100 - percent)) / 100);
}

module.exports = {
  applyDiscount,
};