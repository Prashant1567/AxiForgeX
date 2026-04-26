import { callLLM } from '../utils/llm.js';
import {
  CLASSIFY_PROMPT,
  FIRST_PRINCIPLES_PROMPT,
  SYSTEMS_THINKING_PROMPT,
  INVERSION_PROMPT,
  PROBABILISTIC_PROMPT,
  SECOND_ORDER_PROMPT,
  ANTIFRAGILITY_PROMPT,
  SYNTHESIS_PROMPT,
} from '../prompts/templates.js';

const STAGES = [
  { id: 'classification', prompt: CLASSIFY_PROMPT, temp: 0.3 },
  { id: 'firstPrinciples', prompt: FIRST_PRINCIPLES_PROMPT, temp: 0.4 },
  { id: 'systems', prompt: SYSTEMS_THINKING_PROMPT, temp: 0.4 },
  { id: 'inversion', prompt: INVERSION_PROMPT, temp: 0.4 },
  { id: 'probabilistic', prompt: PROBABILISTIC_PROMPT, temp: 0.4 },
  { id: 'secondOrder', prompt: SECOND_ORDER_PROMPT, temp: 0.5 },
  { id: 'antifragility', prompt: ANTIFRAGILITY_PROMPT, temp: 0.5 },
  { id: 'synthesis', prompt: SYNTHESIS_PROMPT, temp: 0.6 },
];

/**
 * Run the full thinking pipeline, sending SSE events for each stage.
 */
export async function runPipeline(problem, domain, sendEvent) {
  let context = '';
  const results = {};

  for (const stage of STAGES) {
    // Signal stage started
    sendEvent({
      stage: stage.id,
      status: 'started',
      content: null,
      metadata: {
        stageNumber: STAGES.indexOf(stage) + 1,
        totalStages: STAGES.length,
      },
    });

    try {
      const userPrompt = buildUserPrompt(problem, domain, context, stage.id);
      const result = await callLLM(stage.prompt, userPrompt, {
        temperature: stage.temp,
        maxTokens: stage.id === 'synthesis' ? 3000 : 2048,
      });

      results[stage.id] = result;

      // Accumulate context for next stage (summarized)
      const headline = result.headline || result.summary || '';
      const insight = result.keyInsight || '';
      const action = result.practicalAction || '';
      context += `\n### ${stage.id}\n- Headline: ${headline}\n- Key Insight: ${insight}\n- Action: ${action}\n`;

      // Signal stage completed
      sendEvent({
        stage: stage.id,
        status: 'completed',
        content: result,
        metadata: {
          stageNumber: STAGES.indexOf(stage) + 1,
          totalStages: STAGES.length,
        },
      });
    } catch (error) {
      console.error(`Stage ${stage.id} failed:`, error.message);
      sendEvent({
        stage: stage.id,
        status: 'error',
        content: { error: error.message },
        metadata: {
          stageNumber: STAGES.indexOf(stage) + 1,
          totalStages: STAGES.length,
        },
      });
    }
  }

  return results;
}

function buildUserPrompt(problem, domain, context, stageId) {
  let prompt = `## Problem\n${problem}\n`;
  if (domain && domain !== 'auto') {
    prompt += `\n## Domain: ${domain}\n`;
  }
  if (context) {
    prompt += `\n## Previous Analysis Context\n${context}\n`;
  }
  return prompt;
}
