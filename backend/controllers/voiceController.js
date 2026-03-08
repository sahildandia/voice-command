const nlpService = require('../services/nlpService');

exports.processCommand = async (req, res) => {
  const { command } = req.body;

  try {
    const intent = nlpService.parseCommand(command);
    res.json(intent);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
