const { db } = require('../db');
const { v4: uuidv4 } = require('uuid');

module.exports = (io) => {
  io.on('connection', (socket) => {
    socket.on('join', ({ matchId }) => {
      socket.join(`match:${matchId}`);
    });

    socket.on('message', async ({ matchId, fromId, text }) => {
      const id = uuidv4();
      const ts = Date.now();
      db.run(`INSERT INTO messages (id,match_id,from_id,text,created_at) VALUES (?,?,?,?,?)`, [id, matchId, fromId, text, ts]);
      io.to(`match:${matchId}`).emit('message', { id, matchId, fromId, text, created_at: ts });
    });
  });
};
