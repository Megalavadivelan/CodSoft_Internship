const { processMessage } = require('../chatbot/chatbotEngine');
const { resetContext } = require('../chatbot/contextManager');

function handleChat(req, res) {
  try {
    const { message, sessionId } = req.body;

    if (!sessionId || typeof sessionId !== 'string') {
      return res.status(400).json({ error: 'sessionId is required' });
    }
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'message is required' });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: 'message is too long' });
    }

    const result = processMessage(sessionId, message);
    return res.status(200).json(result);
  } catch (err) {
    console.error('Chatbot error:', err);
    return res.status(500).json({ error: 'Something went wrong on the server.' });
  }
}

function handleReset(req, res) {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'sessionId is required' });
    resetContext(sessionId);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Reset error:', err);
    return res.status(500).json({ error: 'Something went wrong on the server.' });
  }
}

module.exports = { handleChat, handleReset };
