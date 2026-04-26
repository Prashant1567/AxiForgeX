import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeRoute } from './routes/analyze.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    mode: 'deterministic',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Rate limiting (simple in-memory)
const rateMap = new Map();
app.use('/api', (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 60000;
  const max = 10;
  const hits = rateMap.get(ip) || [];
  const recent = hits.filter(t => now - t < windowMs);
  if (recent.length >= max) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
  }
  recent.push(now);
  rateMap.set(ip, recent);
  next();
});

// API routes
app.use('/api', analyzeRoute);

// Serve static frontend in production
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

if (!['production', 'test'].includes(process.env.NODE_ENV)) {
  app.listen(PORT, () => {
    console.log(`🧠 Thinker server running on http://localhost:${PORT}`);
  });
}

export default app;
