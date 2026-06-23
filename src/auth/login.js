// Authentication — sensitive. Touching this should raise risk.
const SESSION_TTL_MS = 60 * 60 * 1000;

function authenticate(username, password, store) {
  const user = store.findByUsername(username);
  if (!user) return null;
  if (user.passwordHash !== hash(password)) return null;
  return { token: issueToken(user), expiresAt: Date.now() + SESSION_TTL_MS };
}

function hash(s) {
  // Placeholder — do not use in production.
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return String(h);
}

function issueToken(user) {
  return `tok_${user.id}_${Date.now()}`;
}

module.exports = { authenticate, hash, issueToken, SESSION_TTL_MS };
