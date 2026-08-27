const express = require('express');
const router = express.Router();
const { handleChat, handleReset } = require('../controllers/chatbotController');

router.post('/chat', handleChat);
router.post('/reset', handleReset);

module.exports = router;
