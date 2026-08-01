import React, { useEffect, useState } from 'react';
import api from '../../services/axiosInstance';
import '../AdminPanel/AdminPanel.css'; // shared panel styling

/**
 * pages/EditorPanel/EditorPanel.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Fetches GET /api/editor, protected by
 * authorizeRoles('Admin', 'Editor') on the backend - so both Admins
 * and Editors can reach it, but Viewers cannot. The frontend
 * <ProtectedRoute allowedRoles={['Admin', 'Editor']}> mirrors this.
 */
function EditorPanel() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get('/editor')
      .then((res) => {
        if (isMounted) setData(res.data.data);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || 'Failed to load editor data.');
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
      <h1>✏️ Editor Panel</h1>
      <p className="panel-page__subtitle">Content queue - Admin & Editor roles.</p>

      {loading && <p>Loading...</p>}
      {error && <p className="panel-page__error">{error}</p>}

      {data && (
        <div className="panel-card">
          <div className="panel-card__stat">
            <span className="panel-card__value">{data.draftsPendingReview}</span>
            <span className="panel-card__label">Drafts Pending Review</span>
          </div>
          <div className="panel-card__stat">
            <span className="panel-card__value">{data.articlesPublishedThisWeek}</span>
            <span className="panel-card__label">Published This Week</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditorPanel;
