import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

/**
 * store.js
 * ------------------------------------------------------------------
 * A single Redux store for the whole app. Only one slice is needed
 * for this project (auth), but it's kept under `reducer: { auth }`
 * rather than using authReducer directly so additional slices can be
 * added later without changing how components read state
 * (state.auth.xxx everywhere stays stable).
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
