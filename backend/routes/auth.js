const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => res.json({ token: 'mock-jwt-token' }));
router.post('/register', (req, res) => res.json({ token: 'mock-jwt-token' }));

module.exports = router;
