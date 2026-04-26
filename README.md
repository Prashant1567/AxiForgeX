# Thinking Models Playbook 🧠

A Tony Stark-style AI decision engine that analyzes real-world problems through **7 structured thinking models** and **6 expert thinker lenses**.

**Not a chatbot.** This is a thinking engine + planning engine + execution assistant.

## What It Does

1. **Accept** a real-world problem or goal
2. **Classify** the problem type automatically
3. **Analyze** through 7 thinking models in sequence:
   - 🔬 First Principles (Elon Musk lens)
   - 🌐 Systems Thinking (Donella Meadows lens)
   - 🔄 Inversion (Charlie Munger lens)
   - 📊 Probabilistic Thinking (Daniel Kahneman lens)
   - 🌊 Second-Order Effects (Nassim Taleb lens)
   - 🛡️ Antifragility (Nassim Taleb lens)
   - ⚡ Strategy Synthesis (Peter Senge lens)
4. **Produce** a structured decision brief with actionable next steps

## Tech Stack

- **Frontend:** Vite + Vanilla JS + CSS (glassmorphism dark mode)
- **Backend:** Node.js + Express
- **AI:** Google Gemini 2.0 Flash
- **Deployment:** Vercel

## Quick Start

```bash
# Install frontend deps
npm install

# Install server deps
cd server && npm install && cd ..

# Create server/.env
echo "GEMINI_API_KEY=your_key_here" > server/.env

# Run both (2 terminals)
npm run dev          # Frontend: http://localhost:5173
cd server && npm run dev  # Backend: http://localhost:3001
```

## Project Structure

```
├── index.html          # Entry HTML
├── src/                # Frontend
│   ├── main.js         # App entry + router
│   ├── config.js       # Stages & domains
│   ├── components/     # Landing, InputForm, Processing, Results, Error
│   ├── styles/         # Design system, components, animations
│   └── utils/          # Router, API client, markdown renderer
├── server/             # Backend
│   ├── index.js        # Express server
│   ├── routes/         # API endpoints
│   ├── engine/         # Thinking pipeline
│   ├── prompts/        # LLM prompt templates
│   └── utils/          # Gemini API wrapper
└── vercel.json         # Deployment config
```

## License

MIT
