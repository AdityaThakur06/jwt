import React, { useEffect, useState } from 'react';
import api from '../../services/axiosInstance';
import './AdminPanel.css';

/**
 * pages/AdminPanel/AdminPanel.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Fetches GET /api/admin, which the backend protects with BOTH
 * verifyToken AND authorizeRoles('Admin'). This route is also
 * wrapped in <ProtectedRoute allowedRoles={['Admin']}> on the
 * frontend (see App.js), so an Editor or Viewer would already be
 * redirected to /unauthorized before this component even mounts.
 * The backend check is what actually matters for security - the
 * frontend guard is just a better user experience.
 */
function AdminPanel() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get('/admin')
      .then((res) => {
        if (isMounted) setData(res.data.data);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || 'Failed to load admin data.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="panel-page">
      <h1>🛡️ Admin Panel</h1>
      <p className="panel-page__subtitle">Full system access - Admin role only.</p>

      {loading && <p>Loading...</p>}
      {error && <p className="panel-page__error">{error}</p>}

      {data && (
        <div className="panel-card">
          <div className="panel-card__stat">
            <span className="panel-card__value">{data.totalUsers}</span>
            <span className="panel-card__label">Total Users</span>
          </div>
          <div className="panel-card__stat">
            <span className="panel-card__value">{data.systemHealth}</span>
            <span className="panel-card__label">System Health</span>
          </div>
          <div className="panel-card__stat">
            <span className="panel-card__value">{data.secretMetric}</span>
            <span className="panel-card__label">Secret Metric</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
