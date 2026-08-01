import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import './Dashboard.css';

/**
 * pages/Dashboard/Dashboard.js
 * ------------------------------------------------------------------
 * PURPOSE
 * A protected landing page for any authenticated user (Admin,
 * Editor, or Viewer). It reads the current user straight from Redux
 * (no API call is strictly needed here) and offers quick links to
 * the panels the user's role grants access to.
 *
 * This route is wrapped in <ProtectedRoute> (see App.js) with no
 * `allowedRoles` restriction - any authenticated user can reach it,
 * matching the spec ("/dashboard" is listed under Admin, Editor, AND
 * Viewer).
 */
function Dashboard() {
  const { user } = useAppSelector((state) => state.auth);
  const role = user?.role;

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <p>
        Hello, <strong>{user?.name}</strong>. You're logged in as{' '}
        <strong>{role}</strong>.
      </p>

      <div className="dashboard-page__cards">
        <Link to="/profile" className="dashboard-page__card">
          <h3>Profile</h3>
          <p>View your account details.</p>
        </Link>

        {role === 'Admin' && (
          <Link to="/admin" className="dashboard-page__card">
            <h3>Admin Panel</h3>
            <p>Full system access and privileged data.</p>
          </Link>
        )}

        {(role === 'Admin' || role === 'Editor') && (
          <Link to="/editor" className="dashboard-page__card">
            <h3>Editor Panel</h3>
            <p>Manage the content queue.</p>
          </Link>
        )}

        {(role === 'Admin' || role === 'Editor' || role === 'Viewer') && (
          <Link to="/viewer" className="dashboard-page__card">
            <h3>Viewer Panel</h3>
            <p>Browse public-facing content.</p>
          </Link>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
