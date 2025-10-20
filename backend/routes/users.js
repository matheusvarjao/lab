const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

function auth(req, res, next){
  const header = req.headers.authorization;
  if (!header) return res.status(401).send({ error: 'no_auth' });
  const token = header.replace('Bearer ', '');
  try { const data = jwt.verify(token, JWT_SECRET); req.userId = data.id; next(); }
  catch(e){ return res.status(401).send({ error: 'invalid' }); }
}

router.get('/me', auth, (req, res) => {
  db.get(`SELECT id,email,name,avatar,skills,bio,rating_avg,rating_count FROM users WHERE id = ?`, [req.userId], (err, row)=>{
    if (err) return res.status(500).send({error:'db'});
    res.send({ user: row });
  });
});

router.post('/me', auth, (req, res) => {
  const { name, avatar, skills, bio } = req.body;
  db.run(`UPDATE users SET name=?, avatar=?, skills=?, bio=? WHERE id = ?`, [name, avatar, skills, bio, req.userId], function(err){
    if (err) return res.status(500).send({error:'db'});
    res.send({ ok: true });
  });
});

router.get('/discover', auth, (req, res) => {
  db.all(`SELECT id,name,avatar,skills,bio,rating_avg FROM users WHERE id != ? LIMIT 50`, [req.userId], (err, rows)=>{
    if (err) return res.status(500).send({error:'db'});
    res.send({ list: rows });
  });
});

module.exports = router;
