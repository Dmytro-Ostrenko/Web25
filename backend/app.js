const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/playlists', require('./routes/playlists'));
app.use('/api/tracks', require('./routes/tracks'));
app.use('/api/genres', require('./routes/genres'));
app.use('/api/recommendations', require('./routes/recommendations'));

module.exports = app;
