const express = require('express');
const path = require('path');
const fs = require('fs');

const config = require('./config');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');
const DATA_DIR = path.join(__dirname, 'data');

// Make sure the data folder + messages file exist before anything writes to them
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
if (!fs.existsSync(MESSAGES_FILE)) fs.writeFileSync(MESSAGES_FILE, '[]');

app.use(express.json());

// ---- API routes ----
app.get('/api/config', (req, res) => res.json(config));
app.use('/api/contact', contactRoutes);

// ---- Serve the frontend ----
app.use(express.static(FRONTEND_DIR));
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  Jam With Vibe is running → http://localhost:${PORT}\n`);
});
