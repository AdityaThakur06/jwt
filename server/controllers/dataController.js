/**
 * controllers/dataController.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Handlers for every protected endpoint. By the time any of these
 * run, `verifyToken` (and, where relevant, `authorizeRoles`) has
 * already confirmed the request is authenticated/authorized, so
 * these handlers can focus purely on returning data. `req.user` is
 * the decoded JWT payload attached by verifyToken.
 *
 * HOW PROTECTED ROUTES WORK (backend half)
 * Each route below is wired up in routes/dataRoutes.js as:
 *   router.get('/profile', verifyToken, getProfile)
 *   router.get('/admin', verifyToken, authorizeRoles('Admin'), getAdminData)
 *   router.get('/editor', verifyToken, authorizeRoles('Admin','Editor'), getEditorData)
 *   router.get('/viewer', verifyToken, authorizeRoles('Admin','Editor','Viewer'), getViewerData)
 *
 * The middleware chain runs left to right; any middleware can stop
 * the chain by responding directly instead of calling next(). This
 * is what enforces both "must be logged in" and "must have the right
 * role" before any handler here ever executes.
 */

function getProfile(req, res) {
  res.status(200).json({
    message: 'Profile fetched successfully.',
    user: req.user,
  });
}

function getAdminData(req, res) {
  res.status(200).json({
    message: 'Welcome, Admin! This is highly privileged data.',
    data: {
      totalUsers: 3,
      systemHealth: 'OK',
      secretMetric: 42,
    },
    requestedBy: req.user,
  });
}

function getEditorData(req, res) {
  res.status(200).json({
    message: 'Welcome, Editor! Here is your content queue.',
    data: {
      draftsPendingReview: 5,
      articlesPublishedThisWeek: 12,
    },
    requestedBy: req.user,
  });
}

function getViewerData(req, res) {
  res.status(200).json({
    message: 'Welcome, Viewer! Here is public-facing content.',
    data: {
      articles: ['Intro to JWT', 'Understanding RBAC', 'React Router Basics'],
    },
    requestedBy: req.user,
  });
}

module.exports = { getProfile, getAdminData, getEditorData, getViewerData };
