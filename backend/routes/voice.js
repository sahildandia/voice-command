const express = require('express');
const router = express.Router();
const { processCommand } = require('../controllers/voiceController');
const auth = require('../middleware/auth');

router.post('/process-command', auth, processCommand);

module.exports = router;
