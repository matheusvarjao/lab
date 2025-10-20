const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { db } = require('../db');
const { v4: uuidv4 } = require('uuid');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

function auth(req, res, next){
  const header = req.headers.authorization;
  if (!header) return res.status(401).send({ error: 'no_auth' });
  const token = header.replace('Bearer ', '');
  try { const data = jwt.verify(token, JWT_SECRET); req.userId = data.id; next(); }
  catch(e){ return res.status(401).send({ error: 'invalid' }); }
}

router.post('/', auth, (req, res) => {
  const { toId, score, comment } = req.body;
  const id = uuidv4();
  const ts = Date.now();
  db.run(`INSERT INTO reviews (id,from_id,to_id,score,comment,created_at) VALUES (?,?,?,?,?,?)`, [id, req.userId, toId, score, comment || '', ts], function(err){
    if (err) return res.status(500).send({error:'db'});
    db.get(`SELECT AVG(score) as avg, COUNT(*) as cnt FROM reviews WHERE to_id = ?`, [toId], (e,row)=>{
      db.run(`UPDATE users SET rating_avg = ?, rating_count = ? WHERE id = ?`, [row.avg || 0, row.cnt || 0, toId]);
      res.send({ ok:true });
    });
  });
});

router.get('/received/:id', (req,res)=>{
  const toId = req.params.id;
  db.all(`SELECT from_id,score,comment,created_at FROM reviews WHERE to_id = ? ORDER BY created_at DESC`, [toId], (err,rows)=>{
    res.send({ reviews: rows });
  });
});

module.exports = router;
