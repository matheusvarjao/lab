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
  const { toId, liked } = req.body;
  const id = uuidv4();
  db.run(`INSERT OR REPLACE INTO swipes (id,from_id,to_id,liked) VALUES (?,?,?,?)`, [id, req.userId, toId, liked ? 1 : 0], function(err){
    if (err) return res.status(500).send({error:'db'});
    db.get(`SELECT * FROM swipes WHERE from_id = ? AND to_id = ? AND liked = 1`, [toId, req.userId], (e,row)=>{
      if (row && liked){
        const matchId = uuidv4();
        db.run(`INSERT INTO matches (id,a,b) VALUES (?,?,?)`, [matchId, req.userId, toId]);
        return res.send({ ok:true, match: { id: matchId, with: toId } });
      }
      res.send({ ok:true });
    });
  });
});

router.get('/matches', auth, (req, res) => {
  db.all(`SELECT * FROM matches WHERE a = ? OR b = ?`, [req.userId, req.userId], (err, rows)=>{
    res.send({ matches: rows });
  });
});

module.exports = router;
