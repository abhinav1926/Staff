const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err);
  } else {
    console.log('Connected to the SQLite database.');
    
    // Create tables
    db.run(`CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      studentName TEXT,
      status TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT,
      date TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      date TEXT,
      description TEXT
    )`);
  }
});

// --- API Routes ---

// Attendance
app.get('/api/attendance', (req, res) => {
  db.all('SELECT * FROM attendance ORDER BY date DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/attendance', (req, res) => {
  const { date, studentName, status } = req.body;
  const sql = 'INSERT INTO attendance (date, studentName, status) VALUES (?, ?, ?)';
  db.run(sql, [date, studentName, status], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, date, studentName, status });
  });
});

// Notes
app.get('/api/notes', (req, res) => {
  db.all('SELECT * FROM notes ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  const date = new Date().toISOString().split('T')[0];
  const sql = 'INSERT INTO notes (title, content, date) VALUES (?, ?, ?)';
  db.run(sql, [title, content, date], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, content, date });
  });
});

app.delete('/api/notes/:id', (req, res) => {
  const sql = 'DELETE FROM notes WHERE id = ?';
  db.run(sql, req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes > 0 });
  });
});

// Calendar (Events)
app.get('/api/calendar', (req, res) => {
  db.all('SELECT * FROM events ORDER BY date ASC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/calendar', (req, res) => {
  const { title, date, description } = req.body;
  const sql = 'INSERT INTO events (title, date, description) VALUES (?, ?, ?)';
  db.run(sql, [title, date, description], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, title, date, description });
  });
});

app.delete('/api/calendar/:id', (req, res) => {
  const sql = 'DELETE FROM events WHERE id = ?';
  db.run(sql, req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes > 0 });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
