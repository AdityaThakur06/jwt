import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { loginUser } from '../../redux/authSlice';
import './Login.css';

/**
 * pages/Login/Login.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Collects email/password, dispatches the loginUser thunk, and on
 * success redirects to the page the user originally tried to visit
 * (or /dashboard by default).
 *
 * JWT FLOW (frontend half, steps 1-2)
 * 1. User enters credentials and submits the form.
 * 2. We dispatch loginUser({ email, password }), which POSTs to
 *    /api/login via the shared axios instance (see authSlice.js and
 *    services/axiosInstance.js for the rest of the flow).
 * The component itself never touches localStorage directly - that's
 * handled entirely inside authSlice's reducers, keeping this
 * component focused purely on presentation and dispatching.
 */
function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // If the user is already authenticated (e.g. navigated back to
  // /login manually), send them straight to their dashboard.
  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, location.state]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const result = await dispatch(loginUser({ email, password }));
      if (loginUser.fulfilled.match(result)) {
        const redirectTo = location.state?.from?.pathname || '/dashboard';
        navigate(redirectTo, { replace: true });
      }
    },
    [dispatch, email, password, navigate, location.state]
  );

  const fillDemoUser = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Sign In</h1>
        <p className="login-card__subtitle">
          Secure Authentication & Role-Based Access Control demo
        </p>

        {error && <div className="login-card__error">{error}</div>}

        <div className="login-card__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="login-card__field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" className="login-card__submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="login-card__demo">
          <p>Demo accounts (click to autofill):</p>
          <button type="button" onClick={() => fillDemoUser('admin@example.com', 'admin123')}>
            Admin
          </button>
          <button type="button" onClick={() => fillDemoUser('editor@example.com', 'editor123')}>
            Editor
          </button>
          <button type="button" onClick={() => fillDemoUser('viewer@example.com', 'viewer123')}>
            Viewer
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
