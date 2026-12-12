function getCartTotal(prices) {
  if (!Array.isArray(prices)) {
    throw new Error("Invalid price");
  }

  let total = 0;
  for (const price of prices) {
    if (typeof price !== "number" || price < 0) {
      throw new Error("Invalid price");
    }
    total += price;
  }

  return total;
}

function isFreeDelivery(total) {
  return total >= 100000;
}

module.exports = {
  getCartTotal,
  isFreeDelivery,
};