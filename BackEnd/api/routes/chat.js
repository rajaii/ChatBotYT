// api/routes/chat.js
const router = require('express').Router();
const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * POST /api/chat
 * Body: { message: string }
 * Response: { message: string }
 */
router.post('/', async (req, res) => {
  console.log('hitting openai');
  try {
    const { message } = req.body;

    if (typeof message !== 'string' || !message.trim()) {
      return res
        .status(400)
        .json({ error: 'A non-empty "message" string is required.' });
    }

    const systemPrompt =
      'You are a helpful, concise assistant for backend services.';
    const userPrompt = `
  #ROLE: You are a helpful assistant.
  #TASK: Respond concisely and clearly to the user message.
  #INPUT: ${message}
  #FORMAT: Plain text only.
  #CONSTRAINTS: Keep response direct and useful.
      `.trim();

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 500,
    });

    const open_ai_response =
      completion?.choices?.[0]?.message?.content?.trim?.() || '';

    if (!open_ai_response) {
      return res.status(502).json({ error: 'Failed to generate response' });
    }
    console.log('openai response:', open_ai_response);
    return res.status(200).json({ message: open_ai_response });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error in /api/chat:', err);
    if (!res.headersSent) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
});

module.exports = router;
