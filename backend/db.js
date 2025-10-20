const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbFile = process.env.DB_FILE || path.join(__dirname, 'data', 'tintin.sqlite');
const dir = path.dirname(dbFile);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new sqlite3.Database(dbFile);

const init = () => {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      password TEXT,
      name TEXT,
      avatar TEXT,
      skills TEXT,
      bio TEXT,
      rating_avg REAL DEFAULT 0,
      rating_count INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS swipes (
      id TEXT PRIMARY KEY,
      from_id TEXT,
      to_id TEXT,
      liked INTEGER,
      UNIQUE(from_id, to_id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS matches (
      id TEXT PRIMARY KEY,
      a TEXT,
      b TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      match_id TEXT,
      from_id TEXT,
      text TEXT,
      created_at INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      from_id TEXT,
      to_id TEXT,
      score INTEGER,
      comment TEXT,
      created_at INTEGER
    )`);
  });
};

module.exports = { db, init };
