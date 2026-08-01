import React, { useEffect, useState } from 'react';
import api from '../../services/axiosInstance';
import './Profile.css';

/**
 * pages/Profile/Profile.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Fetches GET /api/profile - a protected endpoint that only requires
 * a valid token (no specific role). This demonstrates the full JWT
 * round trip on a real page: the axios request interceptor (see
 * services/axiosInstance.js) automatically attaches the token from
 * localStorage, the backend's verifyToken middleware decodes it, and
 * the controller echoes back req.user - proving the server correctly
 * identified the caller from the token alone.
 */
function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      try {
        const response = await api.get('/profile');
        if (isMounted) {
          setProfile(response.data.user);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Failed to load profile.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      {loading && <p>Loading profile...</p>}
      {error && <p className="profile-page__error">{error}</p>}

      {profile && (
        <div className="profile-card">
          <div className="profile-card__row">
            <span className="profile-card__label">Name</span>
            <span>{profile.name}</span>
          </div>
          <div className="profile-card__row">
            <span className="profile-card__label">Email</span>
            <span>{profile.email}</span>
          </div>
          <div className="profile-card__row">
            <span className="profile-card__label">Role</span>
            <span className="profile-card__role">{profile.role}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
