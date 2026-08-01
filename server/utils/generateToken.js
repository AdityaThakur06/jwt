const jwt = require('jsonwebtoken');

/**
 * utils/generateToken.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Centralizes JWT creation so there's exactly one place that decides
 * what goes into a token's payload and how long it lives.
 *
 * HOW JWT WORKS
 * A JSON Web Token has three parts, separated by dots:
 *   header.payload.signature
 * - header: algorithm + token type (base64url encoded JSON)
 * - payload: the claims we choose to embed (base64url encoded JSON)
 * - signature: HMAC-SHA256(header + "." + payload, JWT_SECRET)
 *
 * The header and payload are just base64-encoded, NOT encrypted -
 * anyone can decode and read them. What makes the token trustworthy
 * is the signature: it can only be produced (and later re-verified)
 * by someone who holds JWT_SECRET. If a client tampers with the
 * payload (e.g. changes role from "Viewer" to "Admin"), the
 * signature no longer matches, and verification (see
 * middleware/verifyToken.js) will reject the token.
 *
 * We intentionally keep the payload minimal (id, name, email, role)
 * as required - never put the password or other sensitive data in
 * here, since it's readable by anyone who has the token.
 */
function generateToken(user) {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
}

module.exports = generateToken;
