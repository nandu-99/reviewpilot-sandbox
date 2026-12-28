export function calculateDiscount(price, discountPercentage) {
  if (!Number.isFinite(price) || !Number.isFinite(discountPercentage)) {
    throw new TypeError("Price and discount percentage must be finite numbers");
  }

  if (price < 0 || discountPercentage < 0 || discountPercentage >= 100) {
    throw new RangeError("Invalid price or discount percentage");
  }

  const discount = Math.min(price * (discountPercentage / 100), 500);
  const finalPrice = price - discount;
  return Number(finalPrice.toFixed(2));
}
