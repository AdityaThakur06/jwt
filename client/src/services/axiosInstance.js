import axios from 'axios';

/**
 * services/axiosInstance.js
 * ------------------------------------------------------------------
 * PURPOSE
 * A pre-configured axios instance shared by the whole app, so every
 * API call automatically:
 *   1. Points at the right base URL.
 *   2. Attaches the current JWT as an Authorization header (request
 *      interceptor) - no component ever manually adds this header.
 *   3. Detects a 401 response (expired/invalid token) and forces a
 *      clean logout + redirect to /login (response interceptor).
 *
 * WHY THIS LIVES OUTSIDE OF REDUX
 * This module has no dependency on the Redux store to avoid a
 * circular import (authSlice imports this file to make the login
 * request). Instead, it reads the token directly from localStorage
 * for the request interceptor, and on 401 it clears localStorage and
 * hard-redirects to /login - which is enough to fully reset auth
 * state on the next app load (authSlice's initialState re-reads
 * localStorage), without needing to dispatch a Redux action from
 * here.
 */
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
});

// Request interceptor: attach the JWT to every outgoing request.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle expired/invalid tokens globally.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear the stale session and force the user back to login.
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Avoid an infinite redirect loop if the login request itself
      // returns 401 (wrong password) - only force-redirect if we're
      // not already on the login page.
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
