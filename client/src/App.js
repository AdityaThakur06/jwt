import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './hooks';
import { restoreSession } from './redux/authSlice';
import Navbar from './components/Navbar/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import AdminPanel from './pages/AdminPanel/AdminPanel';
import EditorPanel from './pages/EditorPanel/EditorPanel';
import ViewerPanel from './pages/ViewerPanel/ViewerPanel';
import Profile from './pages/Profile/Profile';
import Unauthorized from './pages/Unauthorized/Unauthorized';
import NotFound from './pages/NotFound/NotFound';
import './App.css';

/**
 * App.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Root component: renders the Navbar on every page, restores any
 * persisted session on startup, and declares every route along with
 * which ones are protected (and by which roles).
 *
 * SESSION RESTORATION ("stay logged in after refresh")
 * On every full page load, Redux state resets to authSlice's
 * initialState - but that initial state itself already reads
 * localStorage synchronously (see authSlice.js), so isAuthenticated
 * is correct even before this effect runs. We additionally dispatch
 * `restoreSession()` here for clarity/robustness and to cover any
 * edge cases (e.g. localStorage changing in another tab).
 *
 * ROUTE PROTECTION SUMMARY
 *   /                -> public
 *   /login           -> public
 *   /dashboard       -> any authenticated user (Admin, Editor, Viewer)
 *   /admin           -> Admin only
 *   /editor          -> Admin, Editor
 *   /viewer          -> Admin, Editor, Viewer
 *   /profile         -> any authenticated user
 *   /unauthorized    -> public (the "you're logged in but not allowed" page)
 *   *                -> public 404 catch-all
 */
function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <div className="app">
      <Navbar />
      <main className="app__content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          <Route
            path="/editor"
            element={
              <ProtectedRoute allowedRoles={['Admin', 'Editor']}>
                <EditorPanel />
              </ProtectedRoute>
            }
          />

          <Route
            path="/viewer"
            element={
              <ProtectedRoute allowedRoles={['Admin', 'Editor', 'Viewer']}>
                <ViewerPanel />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
