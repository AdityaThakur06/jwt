const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const authorizeRoles = require('../middleware/authorizeRoles');
const {
  getProfile,
  getAdminData,
  getEditorData,
  getViewerData,
} = require('../controllers/dataController');

/**
 * routes/dataRoutes.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Wires up every protected endpoint with its middleware chain.
 *
 * - GET /api/profile - any authenticated user, any role.
 * - GET /api/admin   - Admin only.
 * - GET /api/editor  - Admin or Editor (Admins can do everything
 *                       Editors can, a common RBAC pattern).
 * - GET /api/viewer  - Admin, Editor, or Viewer (i.e. any logged-in
 *                       user, but explicit about which roles are
 *                       intended to use this view).
 *
 * Express runs middleware in the order they're listed as arguments,
 * so `verifyToken` always establishes `req.user` before
 * `authorizeRoles` inspects `req.user.role`.
 */
const router = express.Router();

router.get('/profile', verifyToken, getProfile);
router.get('/admin', verifyToken, authorizeRoles('Admin'), getAdminData);
router.get('/editor', verifyToken, authorizeRoles('Admin', 'Editor'), getEditorData);
router.get(
  '/viewer',
  verifyToken,
  authorizeRoles('Admin', 'Editor', 'Viewer'),
  getViewerData
);

module.exports = router;
