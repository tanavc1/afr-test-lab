// Authentication — sensitive. Overhauled to support email-or-username login
// and role-based permission checks.
const { can } = require("./permissions");

const SESSION_TTL_MS = 30 * 60 * 1000; // shortened from 60m

function authenticate(identifier, password, store) {
  const user = store.findByUsername(identifier) || store.findByEmail(identifier);
  if (!user) return null;
  if (user.passwordHash !== hash(password)) return null;
  return {
    token: issueToken(user),
    expiresAt: Date.now() + SESSION_TTL_MS,
    canAdmin: can(user.role, "admin"),
  };
}

function hash(s) {
  let h = 5381;
  for (const c of s) h = (h * 33) ^ c.charCodeAt(0);
  return String(h >>> 0);
}

function issueToken(user) {
  return `tok_${user.id}_${user.role}_${Date.now()}`;
}

module.exports = { authenticate, hash, issueToken, SESSION_TTL_MS };
