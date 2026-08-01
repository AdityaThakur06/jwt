const jwt = require('jsonwebtoken');

/**
 * middleware/verifyToken.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Guards any route that requires the caller to be logged in. It:
 *   1. Reads the `Authorization` header, expected in the form
 *      "Bearer <token>".
 *   2. Verifies the token's signature and expiry using the same
 *      JWT_SECRET that signed it.
 *   3. On success, attaches the decoded payload to `req.user` so
 *      downstream route handlers (and authorizeRoles) can read
 *      req.user.role / req.user.id / etc. without re-parsing the
 *      token themselves.
 *   4. On failure (missing header, malformed token, bad signature,
 *      or expired token), responds with 401 Unauthorized and never
 *      calls next() - the request stops here.
 *
 * HOW MIDDLEWARE WORKS
 * Express middleware is just a function (req, res, next) that runs
 * before the final route handler. Calling `next()` passes control to
 * the next function in the chain (either another middleware or the
 * route handler). NOT calling `next()` - and instead sending a
 * response - stops the request from reaching anything further down
 * the chain. That's exactly how we block unauthenticated requests
 * here: we respond with 401 and simply never call next().
 */
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'No token provided. Include an Authorization: Bearer <token> header.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, name, email, role, iat, exp }
    next();
  } catch (err) {
    // jwt.verify throws TokenExpiredError for expired tokens and
    // JsonWebTokenError for anything else invalid (bad signature,
    // malformed token, etc). We distinguish them so the frontend can
    // show a clearer message and redirect to login on expiry.
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired. Please log in again.' });
    }
    return res.status(401).json({ message: 'Invalid token.' });
  }
}

module.exports = verifyToken;
