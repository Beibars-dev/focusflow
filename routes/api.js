/**
 * API Routes — Authentication and data endpoints
 */
const express = require('express');
const bcrypt = require('bcryptjs');
const { stmts } = require('../db/database');

const router = express.Router();

// Auth middleware
function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Not authenticated' });
  next();
}

// Register a new user
router.post('/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (username.length < 3) return res.status(400).json({ error: 'Username must be at least 3 characters' });
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email format' });

  if (stmts.findByUsername.get(username)) return res.status(409).json({ error: 'Username already taken' });
  if (stmts.findByEmail.get(email)) return res.status(409).json({ error: 'Email already registered' });

  const hashed = bcrypt.hashSync(password, 10);
  const result = stmts.createUser.run(username, email, hashed);

  req.session.userId = result.lastInsertRowid;
  res.json({ success: true, user: { id: result.lastInsertRowid, username, email } });
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password are required' });

  const user = stmts.findByUsername.get(username);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  req.session.userId = user.id;
  res.json({ success: true, user: { id: user.id, username: user.username, email: user.email } });
});

// Get current user
router.get('/me', requireAuth, (req, res) => {
  const user = stmts.findById.get(req.session.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// Save user data
router.post('/data', requireAuth, (req, res) => {
  const { data } = req.body;
  stmts.upsertData.run(req.session.userId, JSON.stringify(data));
  res.json({ success: true });
});

// Load user data
router.get('/data', requireAuth, (req, res) => {
  const row = stmts.getData.get(req.session.userId);
  res.json({ data: row ? JSON.parse(row.data) : null });
});

module.exports = router;
