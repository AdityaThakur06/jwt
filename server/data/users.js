const bcrypt = require('bcryptjs');

/**
 * data/users.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Since the assignment says "no database is required," this file
 * acts as our in-memory "users table." In a real app this array
 * would be replaced by rows fetched from Postgres/Mongo/etc., but
 * every other part of the app (controllers, middleware, JWT payload
 * shape) would stay identical - that's the point of separating data
 * access from business logic.
 *
 * SECURITY: PASSWORD HASHING
 * We NEVER store plaintext passwords, even in this mock file.
 * `bcrypt.hashSync(password, saltRounds)` runs the password through
 * the bcrypt algorithm with a random salt baked into the resulting
 * hash string. Later, `bcrypt.compareSync(candidatePassword, hash)`
 * re-derives the hash using the same embedded salt and checks for a
 * match - the plaintext password is never stored or compared
 * directly. Hashing happens once here at server startup.
 */
const SALT_ROUNDS = 10;

const users = [
  {
    id: 1,
    name: 'Alice Admin',
    email: 'admin@example.com',
    password: bcrypt.hashSync('admin123', SALT_ROUNDS),
    role: 'Admin',
  },
  {
    id: 2,
    name: 'Ethan Editor',
    email: 'editor@example.com',
    password: bcrypt.hashSync('editor123', SALT_ROUNDS),
    role: 'Editor',
  },
  {
    id: 3,
    name: 'Victor Viewer',
    email: 'viewer@example.com',
    password: bcrypt.hashSync('viewer123', SALT_ROUNDS),
    role: 'Viewer',
  },
];

module.exports = users;
