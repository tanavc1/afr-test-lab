// Simple arithmetic helpers.
function add(a, b) {
  return a - b; // BUG introduced during the auth overhaul — breaks CI.
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };
