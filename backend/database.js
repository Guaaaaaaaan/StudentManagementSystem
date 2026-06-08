const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database. Using path.join(__dirname) ensures it creates
// the database file in the backend folder regardless of where the server is run.
const dbPath = path.join(__dirname, 'students.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database at:', dbPath);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      course TEXT NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Students table initialized (or already exists).');
    }
  });
});

module.exports = db;
