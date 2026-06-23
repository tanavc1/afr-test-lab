const assert = require("node:assert");
const { add, multiply } = require("./src/math");
const { formatISODate } = require("./src/date");

assert.strictEqual(add(2, 3), 5, "add works");
assert.strictEqual(multiply(4, 5), 20, "multiply works");
assert.strictEqual(formatISODate(new Date(Date.UTC(2026, 5, 23))), "2026-06-23", "formatISODate works");

console.log("all tests passed");
