import { Router } from 'express';
import { runPipeline } from '../engine/pipeline.js';

export const analyzeRoute = Router();

analyzeRoute.post('/analyze', async (req, res) => {
  const { problem, domain } = req.body;

  // Validate input
  if (!problem || typeof problem !== 'string' || problem.trim().length < 20) {
    return res.status(400).json({
      error: 'Problem statement must be at least 20 characters.',
    });
  }

  // Set up SSE
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });

  const sendEvent = (data) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    await runPipeline(problem.trim(), domain || 'auto', sendEvent);
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('Pipeline error:', error);
    sendEvent({ stage: 'error', status: 'error', content: { error: error.message } });
    res.write('data: [DONE]\n\n');
    res.end();
  }
});
