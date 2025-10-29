// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const chatRouter = require('./api/routes/chat');

const app = express();

// ✅ Global CORS — Express 5 automatically handles OPTIONS if this is before your routes
app.use(cors({ origin: true })); // reflect Origin header
app.options(/.*/, cors({ origin: true }));

app.use(express.json());

app.use((req, _res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});

// ✅ Routes
app.use('/api/chat', chatRouter);

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
