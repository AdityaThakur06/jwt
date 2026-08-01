import React, { useEffect, useState } from 'react';
import api from '../../services/axiosInstance';
import '../AdminPanel/AdminPanel.css'; // shared panel styling

/**
 * pages/ViewerPanel/ViewerPanel.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Fetches GET /api/viewer, protected by
 * authorizeRoles('Admin', 'Editor', 'Viewer') - effectively "any
 * authenticated user," but explicit about which roles are intended
 * to use it, which is good RBAC hygiene even when the list happens
 * to include everyone.
 */
function ViewerPanel() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get('/viewer')
      .then((res) => {
        if (isMounted) setData(res.data.data);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || 'Failed to load viewer data.');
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
      <h1>👁️ Viewer Panel</h1>
      <p className="panel-page__subtitle">Public-facing content - all roles.</p>

      {loading && <p>Loading...</p>}
      {error && <p className="panel-page__error">{error}</p>}

      {data && (
        <ul className="panel-card panel-card__list">
          {data.articles.map((article) => (
            <li key={article}>{article}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ViewerPanel;
