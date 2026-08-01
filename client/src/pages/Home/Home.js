import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import './Home.css';

/**
 * pages/Home/Home.js
 * ------------------------------------------------------------------
 * A public landing page - no route protection needed. It adapts its
 * call-to-action based on `isAuthenticated` purely for UX (send
 * logged-in users to their dashboard, others to login).
 */
function Home() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  return (
    <div className="home-page">
      <h1>Secure Authentication & RBAC Demo</h1>
      <p>
        This app demonstrates JWT-based authentication and Role-Based
        Access Control (RBAC) with three roles: <strong>Admin</strong>,{' '}
        <strong>Editor</strong>, and <strong>Viewer</strong>.
      </p>

      {isAuthenticated ? (
        <p>
          Welcome back, <strong>{user.name}</strong>! You're signed in as{' '}
          <strong>{user.role}</strong>.
        </p>
      ) : (
        <p>Sign in with one of the demo accounts to explore role-based panels.</p>
      )}

      <Link to={isAuthenticated ? '/dashboard' : '/login'} className="home-page__cta">
        {isAuthenticated ? 'Go to Dashboard' : 'Sign In'}
      </Link>
    </div>
  );
}

export default Home;
