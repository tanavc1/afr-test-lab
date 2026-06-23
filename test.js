const assert = require("node:assert");
const { add, multiply } = require("./src/math");

assert.strictEqual(add(2, 3), 5, "add works");
assert.strictEqual(multiply(4, 5), 20, "multiply works");

console.log("all tests passed");
