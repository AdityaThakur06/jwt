# Secure Authentication and Role-Based Access Control using JWT

A full-stack demo of JWT authentication and Role-Based Access Control (RBAC)
built with React (Redux Toolkit, React Router) on the frontend and
Node.js/Express on the backend. No database is used - three mock users are
stored in-memory with bcrypt-hashed passwords.

## Project structure

```
jwt-rbac-app/
├── server/     # Express + JWT + RBAC API
└── client/     # React + Redux Toolkit + React Router frontend
```

## Demo accounts

| Role   | Email                | Password   |
|--------|-----------------------|------------|
| Admin  | admin@example.com     | admin123   |
| Editor | editor@example.com    | editor123  |
| Viewer | viewer@example.com    | viewer123  |

## Running the backend

```bash
cd server
npm install
npm start
```

The API starts on **http://localhost:5000**. Environment variables (JWT
secret, expiry, allowed CORS origin) live in `server/.env`.

## Running the frontend

In a separate terminal:

```bash
cd client
npm install
npm start
```

The React app starts on **http://localhost:3000** and talks to the API at
the URL configured in `client/.env` (`REACT_APP_API_BASE_URL`).

## What to try

1. Go to `/login` and sign in as each of the three demo users (buttons on
   the login page autofill the credentials for you).
2. As **Viewer**, notice the Navbar only shows the Viewer Panel link, and
   manually visiting `/admin` or `/editor` redirects you to `/unauthorized`.
3. As **Admin**, all panels are visible and reachable.
4. Refresh the page after logging in - you stay logged in (session is
   restored from `localStorage`).
5. Click **Logout** - your token is cleared and protected pages redirect to
   `/login`.
6. Wait for the token to expire (1 hour, configurable via
   `JWT_EXPIRES_IN` in `server/.env`) - the next protected API call will
   receive a 401, and the axios response interceptor will automatically
   clear your session and redirect you to `/login`.

## How it works, end to end

1. **Login** - `POST /api/login` checks the email against the mock user
   list and compares the password against its bcrypt hash
   (`server/controllers/authController.js`).
2. **Token issuance** - on success, `server/utils/generateToken.js` signs a
   JWT containing `{ id, name, email, role }`, expiring per
   `JWT_EXPIRES_IN`.
3. **Token storage** - the frontend's `authSlice` stores the token and user
   in Redux state AND in `localStorage`
   (`client/src/redux/authSlice.js`), so a page refresh can restore the
   session.
4. **Authenticated requests** - `client/src/services/axiosInstance.js`
   attaches `Authorization: Bearer <token>` to every outgoing request via a
   request interceptor.
5. **Verification** - `server/middleware/verifyToken.js` checks the
   header, verifies the signature and expiry, and attaches the decoded
   payload to `req.user`.
6. **Authorization (RBAC)** - `server/middleware/authorizeRoles(...roles)`
   checks `req.user.role` against an allow-list per route.
7. **Frontend route guarding** - `client/src/routes/ProtectedRoute.js`
   mirrors the same logic in the UI, redirecting unauthenticated users to
   `/login` and unauthorized (wrong-role) users to `/unauthorized`.
8. **Expiry handling** - if a request comes back 401 (invalid/expired
   token), the axios response interceptor clears `localStorage` and
   forces a redirect to `/login`.

This project has been built and verified end-to-end: the backend was
started and exercised with real HTTP requests for every role/endpoint
combination (200s for allowed roles, 403s for disallowed roles, 401s for
missing/invalid tokens), and the frontend was compiled with
`react-scripts build` to confirm there are no syntax or import errors.
