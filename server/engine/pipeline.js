import { analyzeProblem, getThinkingStages } from './thinkingEngine.js';

const STAGES = getThinkingStages();

/**
 * Run the full thinking pipeline, sending SSE events for each stage.
 */
export async function runPipeline(problem, domain, sendEvent) {
  const results = analyzeProblem(problem, domain);

  for (const stage of STAGES) {
    sendEvent({
      stage,
      status: 'started',
      content: null,
      metadata: {
        stageNumber: STAGES.indexOf(stage) + 1,
        totalStages: STAGES.length,
      },
    });

    sendEvent({
      stage,
      status: 'completed',
      content: results[stage],
      metadata: {
        stageNumber: STAGES.indexOf(stage) + 1,
        totalStages: STAGES.length,
      },
    });
  }

  return results;
}
