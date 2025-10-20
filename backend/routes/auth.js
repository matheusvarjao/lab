const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db } = require('../db');
const { v4: uuidv4 } = require('uuid');

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).send({ error: 'missing' });
  const hash = await bcrypt.hash(password, 10);
  const id = uuidv4();
  db.run(`INSERT INTO users (id,email,password,name) VALUES (?,?,?,?)`, [id, email, hash, name || ''], function(err) {
    if (err) return res.status(400).send({ error: 'email_exists' });
    const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });
    res.send({ token, user: { id, email, name } });
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) return res.status(400).send({ error: 'invalid_credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).send({ error: 'invalid_credentials' });
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '30d' });
    delete user.password;
    res.send({ token, user });
  });
});

module.exports = router;
