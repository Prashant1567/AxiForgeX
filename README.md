> Thinking Models Playbook

A practical decision engine that analyzes real-world problems through structured thinking models and returns an actionable decision brief.

This is not a chatbot. It is a thinking engine, planning engine, and execution assistant.

## What It Does

1. Accepts a real-world problem or goal
2. Classifies the problem type automatically
3. Analyzes it through structured thinking models:
   - First principles
   - Systems thinking
   - Inversion
   - Probabilistic thinking
   - Second-order thinking
   - Antifragility
   - Learning organization thinking
   - Multidisciplinary mental models
4. Produces a structured decision brief with:
   - Problem breakdown
   - Root cause hypotheses
   - Strategy
   - Next steps
   - Risks
   - Thinking-model insights

## Tech Stack

- Frontend: Vite + Vanilla JS + CSS
- Backend: Node.js + Express
- Engine: deterministic thinking-model analysis
- Deployment: Vercel

## Quick Start

```bash
# Install frontend deps
npm install

# Install server deps
cd server && npm install && cd ..

# Run both in two terminals
npm run dev
cd server && npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:3001

## Environment

No environment variable is required for the MVP. The app runs with the deterministic thinking engine by default.

`GEMINI_API_KEY` may exist in `server/.env` for future LLM-backed experiments, but the current MVP does not require it.

## Tests

```bash
npm test
npm run build
```

## Project Structure

```text
index.html              Entry HTML
src/                    Frontend
  main.js               App entry + router
  config.js             Stages and domains
  components/           Landing, InputForm, Processing, Results, Error
  styles/               Design system and component styles
  utils/                Router, API client, markdown renderer
server/                 Backend
  index.js              Express server
  routes/analyze.js     Analyze endpoint
  engine/pipeline.js    SSE pipeline
  engine/thinkingEngine.js
                        Deterministic thinking-model engine
```

## License

MIT
