import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks';

/**
 * routes/ProtectedRoute.js
 * ------------------------------------------------------------------
 * PURPOSE
 * A wrapper component that guards a route on the FRONTEND, mirroring
 * what verifyToken/authorizeRoles do on the backend. It's used like:
 *
 *   <Route path="/admin" element={
 *     <ProtectedRoute allowedRoles={['Admin']}>
 *       <AdminPanel />
 *     </ProtectedRoute>
 *   } />
 *
 * HOW PROTECTED ROUTES WORK (frontend half)
 * 1. If the user isn't authenticated at all, we redirect to /login.
 *    `replace` is used so the protected route doesn't stay in the
 *    browser history (pressing "back" won't bounce them right back
 *    into the guarded page).
 * 2. If `allowedRoles` is provided and the user's role isn't in that
 *    list, we redirect to /unauthorized instead of /login - they ARE
 *    logged in, they just don't have permission for this specific
 *    page.
 * 3. Otherwise we render the protected `children`.
 *
 * IMPORTANT: this is a UX convenience, not a real security boundary.
 * The actual enforcement happens on the backend via verifyToken and
 * authorizeRoles - a determined user could bypass this component
 * entirely (e.g. by editing the JS bundle), but they still could not
 * get real data back from a protected API endpoint without a valid
 * token bearing the right role.
 */
function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

export default ProtectedRoute;
