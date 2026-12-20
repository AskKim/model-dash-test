// price.js
function totalPrice(price, quantity, discountRate) {
  const subtotal = price * quantity;
  const discount = subtotal * discountRate;
  const afterDiscount = subtotal - discount;
  return afterDiscount - discount;
}

module.exports = { totalPrice };
