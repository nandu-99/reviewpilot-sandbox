import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateDiscount } from "../src/discount.js";

describe("calculateDiscount", () => {
  it("keeps a zero-priced item free after a discount", () => {
    assert.equal(calculateDiscount(0, 25), 0);
  });

  it("subtracts the percentage discount", () => {
    assert.equal(calculateDiscount(1000, 20), 800);
  });

  it("caps the discount amount at 500", () => {
    assert.equal(calculateDiscount(10000, 50), 9500);
    assert.equal(calculateDiscount(1000, 50), 500);
  });

  it("rounds the final price to two decimal places", () => {
    assert.equal(calculateDiscount(99.99, 15), 84.99);
    assert.equal(calculateDiscount(99.99, 75), 25);
  });

  it("accepts both percentage boundaries", () => {
    assert.equal(calculateDiscount(100, 0), 100);
    assert.equal(calculateDiscount(100, 100), 0);
    assert.equal(calculateDiscount(1000, 100), 500);
  });

  it("rejects negative prices and out-of-range percentages", () => {
    assert.throws(() => calculateDiscount(-1, 20), RangeError);
    assert.throws(() => calculateDiscount(100, -1), RangeError);
    assert.throws(() => calculateDiscount(100, 101), RangeError);
  });
});
