import React, { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { logout } from '../../redux/authSlice';
import './Navbar.css';

/**
 * components/Navbar/Navbar.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Top navigation bar. Reads `isAuthenticated` and `user.role` from
 * Redux to decide which links to show:
 *   - Logged out: only "Login".
 *   - Logged in: "Dashboard", "Profile", "Logout", plus whichever of
 *     "Admin Panel" / "Editor Panel" / "Viewer Panel" match the
 *     user's role (Admins see all three, since they're allowed on
 *     every panel per the backend's authorizeRoles lists).
 *
 * Hiding a link the user isn't allowed to use is purely a UX nicety
 * - the real access control still happens via ProtectedRoute on the
 * frontend and verifyToken/authorizeRoles on the backend.
 */
function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const handleLogout = useCallback(() => {
    dispatch(logout());
    navigate('/login');
  }, [dispatch, navigate]);

  const role = user?.role;

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <Link to="/">🔐 SecureApp</Link>
      </div>

      <div className="navbar__links">
        <Link to="/">Home</Link>

        {isAuthenticated && <Link to="/dashboard">Dashboard</Link>}
        {isAuthenticated && <Link to="/profile">Profile</Link>}
        {role === 'Admin' && <Link to="/admin">Admin Panel</Link>}
        {(role === 'Admin' || role === 'Editor') && (
          <Link to="/editor">Editor Panel</Link>
        )}
        {(role === 'Admin' || role === 'Editor' || role === 'Viewer') && (
          <Link to="/viewer">Viewer Panel</Link>
        )}

        {isAuthenticated ? (
          <button className="navbar__logout-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

      {isAuthenticated && (
        <div className="navbar__user">
          {user.name} <span className="navbar__role-badge">{role}</span>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
