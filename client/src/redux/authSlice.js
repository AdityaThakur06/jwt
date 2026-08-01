import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/axiosInstance';

/**
 * authSlice.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Centralizes all authentication state: who's logged in, their JWT,
 * and the loading/error status of the login request. Every component
 * that needs to know "am I logged in?" or "what's my role?" reads
 * from this single slice via useSelector - there is no duplicate
 * copy of this state anywhere else in the app.
 *
 * HOW REDUX AUTHENTICATION WORKS HERE
 * 1. loginUser (async thunk) posts credentials to POST /api/login.
 * 2. On success, the backend's { token, user } response becomes the
 *    thunk's fulfilled payload. We store BOTH in Redux state AND in
 *    localStorage (see below) so a page refresh can restore the
 *    session without forcing a re-login.
 * 3. `restoreSession` is dispatched once on app startup (see
 *    App.js) to hydrate Redux state from whatever's in
 *    localStorage, keeping the user logged in across refreshes.
 * 4. `logout` clears both Redux state and localStorage.
 */

// Read any persisted session synchronously so components relying on
// isAuthenticated on the very first render (before any effects run)
// still see the correct value.
const persistedToken = localStorage.getItem('token');
const persistedUserRaw = localStorage.getItem('user');
let persistedUser = null;
try {
  persistedUser = persistedUserRaw ? JSON.parse(persistedUserRaw) : null;
} catch {
  persistedUser = null;
}

const initialState = {
  user: persistedUser,
  token: persistedToken,
  isAuthenticated: Boolean(persistedToken && persistedUser),
  loading: false,
  error: null,
};

/**
 * loginUser
 * ------------------------------------------------------------------
 * createAsyncThunk generates loginUser.pending / .fulfilled /
 * .rejected action types automatically. We dispatch this from the
 * Login page with the email/password the user typed; the component
 * itself never touches localStorage or axios directly - all of that
 * is encapsulated here, which is the point of centralizing state
 * logic in Redux rather than scattering it across components.
 */
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post('/login', { email, password });
      return response.data; // { message, token, user }
    } catch (err) {
      const message =
        err.response?.data?.message || 'Login failed. Please try again.';
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Synchronous alternative to the thunk's fulfilled case - kept
    // per the spec's required reducer list, and useful if you ever
    // want to set auth state without going through the network
    // (e.g. tests).
    loginSuccess(state, action) {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },

    logout(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },

    // Rehydrates Redux state from localStorage. Dispatched once on
    // app startup so a page refresh doesn't log the user out, even
    // though Redux state itself resets to `initialState` on every
    // full page load.
    restoreSession(state) {
      const token = localStorage.getItem('token');
      const userRaw = localStorage.getItem('user');
      if (token && userRaw) {
        try {
          state.user = JSON.parse(userRaw);
          state.token = token;
          state.isAuthenticated = true;
        } catch {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
        }
      }
    },

    // Called by the axios response interceptor when the backend
    // returns 401 for an expired/invalid token, so we can clear
    // stale session state anywhere in the app, not just from a
    // manual logout button.
    sessionExpired(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.error = 'Your session has expired. Please log in again.';
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const { token, user } = action.payload;
        state.loading = false;
        state.isAuthenticated = true;
        state.token = token;
        state.user = user;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.error = action.payload || 'Login failed.';
      });
  },
});

export const { loginSuccess, logout, restoreSession, sessionExpired } =
  authSlice.actions;

export default authSlice.reducer;
