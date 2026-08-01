import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

/**
 * pages/NotFound/NotFound.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Catch-all route (path="*") rendered for any URL that doesn't match
 * one of the app's defined routes.
 */
function NotFound() {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NotFound;
