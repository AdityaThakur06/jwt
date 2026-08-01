/**
 * middleware/authorizeRoles.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Adds Role-Based Access Control (RBAC) on top of authentication.
 * `verifyToken` answers "who is this?" - `authorizeRoles` answers
 * "is this person allowed to do THIS specific thing?"
 *
 * HOW RBAC WORKS HERE
 * `authorizeRoles` is a higher-order function: it takes a list of
 * allowed roles (e.g. "Admin", "Editor") and RETURNS an Express
 * middleware function tailored to that list. This lets us reuse the
 * same middleware factory for different routes with different rules:
 *
 *   router.get('/admin', verifyToken, authorizeRoles('Admin'), handler)
 *   router.get('/editor', verifyToken, authorizeRoles('Admin', 'Editor'), handler)
 *
 * Because `verifyToken` runs first in the middleware chain, by the
 * time `authorizeRoles` executes, `req.user.role` is already
 * available (it was decoded straight from the verified JWT payload -
 * the client cannot forge this without invalidating the signature).
 * If the role isn't in the allowed list, we respond 403 Forbidden and
 * stop the chain; otherwise we call next() and the real route
 * handler runs.
 */
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      // Defensive check: authorizeRoles should always run AFTER
      // verifyToken, but if it's ever wired up alone, fail closed.
      return res.status(401).json({ message: 'Not authenticated.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Requires one of: ${allowedRoles.join(', ')}.`,
      });
    }

    next();
  };
}

module.exports = authorizeRoles;
