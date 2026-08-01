import React from 'react';
import { Link } from 'react-router-dom';
import './Unauthorized.css';

/**
 * pages/Unauthorized/Unauthorized.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Shown when ProtectedRoute detects the user IS authenticated but
 * their role isn't in the route's `allowedRoles` list (e.g. a Viewer
 * trying to visit /admin). Distinct from redirecting to /login,
 * since the problem here isn't "not logged in" - it's "logged in,
 * wrong permissions."
 */
function Unauthorized() {
  return (
    <div className="unauthorized-page">
      <h1>🚫 403 - Unauthorized</h1>
      <p>You don't have permission to view this page.</p>
      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Unauthorized;
