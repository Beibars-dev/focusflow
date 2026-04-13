/**
 * FocusFlow Server — Entry Point
 * Express.js server with session auth and static file serving
 */
const express = require('express');
const session = require('express-session');
const path = require('path');

// Initialize database (creates tables on import)
require('./db/database');

const apiRoutes = require('./routes/api');
const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'focusflow-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000, httpOnly: true }
}));

// API routes
app.use('/api', apiRoutes);

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  🎯 FocusFlow server running at http://localhost:${PORT}\n`);
});
