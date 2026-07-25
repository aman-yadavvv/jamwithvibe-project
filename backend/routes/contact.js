const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const DATA_FILE = path.join(__dirname, '..', 'data', 'messages.json');

function readMessages() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function writeMessages(messages) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
}

// POST /api/contact  — save a message from the contact form
router.post('/', (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are all required.' });
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: 'That email address doesn\'t look right.' });
  }

  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message).slice(0, 3000),
    receivedAt: new Date().toISOString(),
  };

  const messages = readMessages();
  messages.push(entry);
  writeMessages(messages);

  console.log(`[contact] New message from ${entry.name} <${entry.email}>`);

  // NOTE: To actually email yourself when a message comes in, plug in
  // a provider like Nodemailer + Gmail/SendGrid here. For now messages
  // are stored in backend/data/messages.json so nothing is lost.

  res.status(201).json({ ok: true });
});

// GET /api/contact — list saved messages (handy while testing locally)
router.get('/', (req, res) => {
  res.json(readMessages());
});

module.exports = router;
