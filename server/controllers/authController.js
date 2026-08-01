const bcrypt = require('bcryptjs');
const users = require('../data/users');
const generateToken = require('../utils/generateToken');

/**
 * controllers/authController.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Handles the login flow: find the user by email, verify the
 * password against its bcrypt hash, and issue a JWT on success.
 *
 * JWT FLOW (backend half)
 *   1. Client POSTs { email, password } to /api/login.
 *   2. We look up the user by email in our mock "table."
 *   3. bcrypt.compare() re-hashes the candidate password with the
 *      salt embedded in the stored hash and checks for a match -
 *      this never requires decrypting the stored hash (bcrypt hashes
 *      are one-way).
 *   4. On success, generateToken() signs a JWT containing
 *      { id, name, email, role } and we return it to the client.
 *   5. We deliberately never send the password hash back to the
 *      client, even on success - `password` is stripped out below.
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = users.find(
      (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );

    // Use the same generic error message whether the email doesn't
    // exist or the password is wrong. This avoids leaking which
    // emails are registered (a common security best practice).
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user);

    // eslint-disable-next-line no-unused-vars
    const { password: _omit, ...safeUser } = user;

    return res.status(200).json({
      message: 'Login successful.',
      token,
      user: safeUser,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error during login.', error: err.message });
  }
}

module.exports = { login };
