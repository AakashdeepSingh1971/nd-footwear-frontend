import { test } from "node:test";
import assert from "node:assert/strict";
import { rupees, savings } from "./format.ts";

test("rupees keeps whole amounts whole", () => {
  assert.equal(rupees(1200), "₹1,200");
  assert.equal(rupees(270), "₹270");
});

test("rupees shows paise only when there are any", () => {
  assert.equal(rupees(149.9), "₹149.90");
  assert.equal(rupees(1234.5), "₹1,234.50");
});

test("rupees is empty for missing values", () => {
  assert.equal(rupees(null), "");
  assert.equal(rupees(undefined), "");
});

test("rupees handles zero and large amounts", () => {
  assert.equal(rupees(0), "₹0");
  assert.equal(rupees(125000), "₹1,25,000");
});

test("savings is MRP minus price, only when positive", () => {
  assert.equal(savings(399, 599), 200);
  assert.equal(savings(599, 599), null);
  assert.equal(savings(null, 599), null);
  assert.equal(savings(400, null), null);
});
