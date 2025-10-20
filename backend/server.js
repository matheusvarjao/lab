require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { init } = require('./db');

init();

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: { origin: process.env.FRONTEND_URL || '*' }
});

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/swipe', require('./routes/swipe'));
app.use('/api/review', require('./routes/review'));

require('./sockets/chat')(io);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`TINTIN backend running on ${PORT}`));
