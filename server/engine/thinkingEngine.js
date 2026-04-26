const DOMAIN_KEYWORDS = {
  technical: ['api', 'bug', 'code', 'deploy', 'error', 'latency', 'server', 'software', 'technical'],
  product: ['customer', 'feature', 'onboarding', 'product', 'retention', 'signup', 'user', 'ux'],
  strategy: ['business', 'competition', 'growth', 'market', 'revenue', 'strategy'],
  operational: ['handoff', 'operations', 'process', 'quality', 'queue', 'workflow'],
  financial: ['budget', 'cash', 'cost', 'financial', 'investment', 'margin', 'price', 'profit'],
  personal: ['career', 'habit', 'learn', 'personal', 'skill', 'time'],
};

const STOP_WORDS = new Set([
  'about', 'after', 'again', 'against', 'because', 'before', 'being', 'between', 'could', 'during',
  'every', 'from', 'have', 'into', 'more', 'need', 'only', 'other', 'over', 'problem', 'should',
  'than', 'that', 'their', 'there', 'these', 'thing', 'this', 'through', 'under', 'users', 'want',
  'with', 'without', 'would',
]);

const STAGES = [
  'classification',
  'firstPrinciples',
  'systems',
  'inversion',
  'probabilistic',
  'secondOrder',
  'antifragility',
  'learningOrg',
  'multidisciplinary',
  'synthesis',
];

export function getThinkingStages() {
  return STAGES;
}

export function analyzeProblem(problem, selectedDomain = 'auto') {
  const cleaned = normalizeProblem(problem);
  const signals = extractSignals(cleaned);
  const classification = classifyProblem(cleaned, selectedDomain, signals);
  const fundamentals = buildFundamentals(cleaned, signals);
  const system = buildSystem(cleaned, classification, signals);
  const failures = buildFailureModes(classification, fundamentals);
  const probabilities = buildProbabilities(classification, signals);
  const secondOrder = buildSecondOrder(classification);
  const robustness = buildRobustAction(classification);
  const learning = buildLearningLoop(classification);
  const multidisciplinary = buildMentalModels(classification);

  return {
    classification,
    firstPrinciples: {
      headline: 'Reduce the problem to constraints, users, incentives, and measurable outcomes.',
      analysis: [
        '### Problem breakdown',
        `- Stated problem: ${cleaned}`,
        ...fundamentals.map(item => `- ${item}`),
        '',
        'Musk lens: remove inherited assumptions and define the smallest measurable outcome that would prove progress.',
      ].join('\n'),
      keyInsight: fundamentals[0],
      practicalAction: 'Write a one-page brief with the constraint, target user, current baseline, and one measurable success metric.',
      confidence: 0.74,
      risks: ['Solving a symptom instead of the constraint', 'Optimizing without a baseline'],
    },
    systems: {
      headline: 'The leverage point is the feedback loop closest to the user-visible failure.',
      analysis: [
        '### System map',
        ...system.map(item => `- ${item}`),
        '',
        'Meadows lens: improve the information flow before adding more activity.',
      ].join('\n'),
      keyInsight: system[0],
      practicalAction: 'Map the current workflow from trigger to outcome, then instrument the step with the largest delay or drop-off.',
      confidence: 0.72,
      risks: ['Changing one node while ignoring upstream incentives', 'Missing delayed side effects'],
    },
    inversion: {
      headline: 'Prevent the obvious ways this can fail before pursuing upside.',
      analysis: [
        '### Failure paths',
        ...failures.map(item => `- ${item}`),
        '',
        'Munger lens: invert the goal and remove the failure modes that are easiest to predict.',
      ].join('\n'),
      keyInsight: failures[0],
      practicalAction: 'Create a short pre-mortem and choose one failure path to block this week.',
      confidence: 0.7,
      risks: ['Ignoring incentives', 'Mistaking activity for progress', 'Letting vague ownership persist'],
    },
    probabilistic: {
      headline: 'Treat the first plan as a bet and size it by confidence, not hope.',
      analysis: [
        '### Probability-weighted outcomes',
        ...probabilities.map(item => `- ${item}`),
        '',
        'Kahneman lens: lower confidence until evidence arrives, and watch for confirmation bias.',
      ].join('\n'),
      keyInsight: 'The base case should drive the plan; the best case should not drive resourcing.',
      practicalAction: 'Define the evidence that would make you continue, pivot, or stop after the first experiment.',
      confidence: 0.68,
      risks: ['Overconfidence', 'Small sample size', 'Confirmation bias'],
    },
    secondOrder: {
      headline: 'The first fix will create new incentives, load, and expectations.',
      analysis: [
        '### Second-order effects',
        ...secondOrder.map(item => `- ${item}`),
        '',
        'Taleb lens: look for hidden fragility before scaling the intervention.',
      ].join('\n'),
      keyInsight: secondOrder[0],
      practicalAction: 'Before rollout, list who changes behavior after the fix and what new bottleneck they may create.',
      confidence: 0.66,
      risks: ['Local improvement that worsens the whole system', 'New dependency on a fragile process'],
    },
    antifragility: {
      headline: 'Use small reversible experiments with capped downside and visible learning.',
      analysis: [
        '### Robustness plan',
        ...robustness.map(item => `- ${item}`),
        '',
        'Taleb lens: protect the downside, keep optionality, and learn from stress.',
      ].join('\n'),
      keyInsight: robustness[0],
      practicalAction: 'Run the smallest reversible test that can expose the main assumption without risking the whole system.',
      confidence: 0.73,
      risks: ['Big-bang rollout', 'No stop-loss rule', 'No owner for monitoring'],
    },
    learningOrg: {
      headline: 'The MVP improves when execution produces feedback, not just output.',
      analysis: [
        '### Learning loop',
        ...learning.map(item => `- ${item}`),
        '',
        'Senge lens: make the work teach the team how the system really behaves.',
      ].join('\n'),
      keyInsight: learning[0],
      practicalAction: 'Schedule a short review after the first experiment: what changed, what surprised us, what do we try next?',
      confidence: 0.71,
      risks: ['No feedback cadence', 'Private learnings that never update the team model'],
    },
    multidisciplinary: {
      headline: 'Use multiple mental models to avoid a one-frame answer.',
      analysis: [
        '### Multidisciplinary mental models',
        ...multidisciplinary.map(item => `- ${item}`),
      ].join('\n'),
      keyInsight: multidisciplinary[0],
      practicalAction: 'Review the plan through incentives, bottlenecks, base rates, and user behavior before committing.',
      confidence: 0.69,
      risks: ['Single-cause explanation', 'Ignoring human incentives', 'Overfitting to one anecdote'],
    },
    synthesis: buildSynthesis(classification, fundamentals, system, failures, robustness, learning),
  };
}

export function classifyProblem(problem, selectedDomain = 'auto', signals = extractSignals(problem)) {
  const scores = Object.fromEntries(Object.keys(DOMAIN_KEYWORDS).map(domain => [domain, 0]));
  const lower = problem.toLowerCase();

  for (const [domain, words] of Object.entries(DOMAIN_KEYWORDS)) {
    for (const word of words) {
      if (lower.includes(word)) scores[domain] += 1;
    }
  }

  const inferredDomain = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'strategy';
  const type = selectedDomain && selectedDomain !== 'auto' ? selectedDomain : inferredDomain;
  const complexity = inferComplexity(problem, signals);

  return {
    type,
    complexity,
    domain: domainLabel(type),
    tags: signals.keyTerms.slice(0, 5),
    summary: summarize(problem),
  };
}

export function isMeaningfulProblem(problem) {
  if (!problem || typeof problem !== 'string') return false;
  const trimmed = problem.trim();
  const letters = trimmed.match(/[a-z]/gi) || [];
  const words = trimmed.match(/[a-z0-9]+/gi) || [];
  const uniqueWords = new Set(words.map(word => word.toLowerCase()));
  return trimmed.length >= 20 && letters.length >= 12 && uniqueWords.size >= 4;
}

function normalizeProblem(problem) {
  return String(problem || '').trim().replace(/\s+/g, ' ');
}

function extractSignals(problem) {
  const words = (problem.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(word => word.length > 3 && !STOP_WORDS.has(word));
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);
  const keyTerms = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word]) => word)
    .slice(0, 8);

  return {
    keyTerms: keyTerms.length ? keyTerms : ['baseline', 'constraint', 'outcome'],
    hasMetric: /\d|%|percent|revenue|cost|time|days|weeks|months/i.test(problem),
    hasUncertainty: /maybe|might|unclear|suspect|think|unknown|risk|probably/i.test(problem),
    sentenceCount: Math.max(1, problem.split(/[.!?]+/).filter(Boolean).length),
  };
}

function inferComplexity(problem, signals) {
  if (problem.length > 700 || signals.sentenceCount > 5 || signals.hasUncertainty) return 'high';
  if (problem.length > 220 || signals.hasMetric) return 'medium';
  return 'low';
}

function summarize(problem) {
  return problem.length > 180 ? `${problem.slice(0, 177).trim()}...` : problem;
}

function domainLabel(type) {
  return {
    technical: 'Technical / Engineering',
    product: 'Product / Design',
    strategy: 'Business Strategy',
    operational: 'Operations / Process',
    financial: 'Financial / Investment',
    personal: 'Personal / Career',
  }[type] || 'General Strategy';
}

function buildFundamentals(problem, signals) {
  return [
    `Core constraint to test: ${signals.keyTerms.slice(0, 3).join(', ')}.`,
    signals.hasMetric
      ? 'The problem includes measurable evidence; preserve that baseline and compare every action against it.'
      : 'The problem lacks a clear baseline; define one before choosing a solution.',
    'The user-visible outcome matters more than internal effort or preferred solutions.',
    'Any plan should isolate one assumption at a time so learning is attributable.',
  ];
}

function buildSystem(problem, classification, signals) {
  return [
    `Primary system: ${classification.domain} actors, constraints, feedback, and incentives around the stated outcome.`,
    `Likely inputs: ${signals.keyTerms.slice(0, 4).join(', ')}.`,
    'Feedback loop: action changes behavior, behavior changes metrics, metrics update the next action.',
    'Leverage point: shorten the delay between observing the problem and changing the next experiment.',
  ];
}

function buildFailureModes(classification, fundamentals) {
  return [
    `Failure mode: jumping to a ${classification.type} solution before validating the core constraint.`,
    'Failure mode: unclear ownership creates slow decisions and weak follow-through.',
    'Failure mode: measuring output instead of the outcome users or stakeholders experience.',
    `Failure mode: ignoring this fundamental: ${fundamentals[1]}`,
  ];
}

function buildProbabilities(classification, signals) {
  const base = classification.complexity === 'high' ? 45 : classification.complexity === 'medium' ? 55 : 65;
  return [
    `Best case (${Math.min(base + 20, 85)}% if assumptions are right): focused intervention improves the target metric quickly.`,
    `Base case (${base}%): one or two experiments reveal the real bottleneck and improve decision quality.`,
    `Worst case (${Math.max(100 - base - 20, 10)}%): the first hypothesis is wrong, but a capped test prevents major downside.`,
    signals.hasUncertainty
      ? 'Uncertainty is explicit; use evidence gates before scaling.'
      : 'Uncertainty is implicit; write down what would disconfirm the plan.',
  ];
}

function buildSecondOrder(classification) {
  return [
    'A successful fix can move the bottleneck somewhere else in the system.',
    'Stakeholders may optimize toward the new metric even if it weakens the broader goal.',
    `In ${classification.domain}, faster execution can increase support, coordination, or quality-control load.`,
    'If the intervention becomes standard, future teams may copy it without the original context.',
  ];
}

function buildRobustAction(classification) {
  return [
    'Cap downside by making the first action reversible, observable, and time-boxed.',
    'Create optionality by testing two plausible paths when cost is low.',
    `For this ${classification.type} problem, prefer a measured pilot over a full rollout.`,
    'Define a stop-loss threshold before the experiment begins.',
  ];
}

function buildLearningLoop(classification) {
  return [
    'Convert each action into a learning cycle: hypothesis, test, observation, decision.',
    'Make the team mental model explicit so surprises update the plan instead of becoming blame.',
    `For ${classification.domain}, keep a weekly artifact with metric changes, decisions, and open questions.`,
    'Use the review cadence to remove stale assumptions.',
  ];
}

function buildMentalModels(classification) {
  return [
    'Bottleneck theory: improve the limiting constraint before optimizing adjacent work.',
    'Incentives: check what each actor is rewarded for doing.',
    'Base rates: compare this situation to similar attempts before trusting intuition.',
    `Opportunity cost: every ${classification.type} action displaces another possible bet.`,
  ];
}

function buildSynthesis(classification, fundamentals, system, failures, robustness, learning) {
  const nextSteps = [
    'Define the outcome metric and current baseline.',
    'Map the workflow or system that produces the problem.',
    'Choose the highest-leverage failure path to block.',
    'Run one reversible experiment with a stop rule.',
    'Review evidence and update the next action.',
  ];

  return {
    headline: `Run a small evidence-driven ${classification.type} experiment before scaling the solution.`,
    analysis: [
      '## Problem breakdown',
      `- Type: ${classification.domain}`,
      `- Complexity: ${classification.complexity}`,
      `- Summary: ${classification.summary}`,
      `- Fundamental constraint: ${fundamentals[0]}`,
      '',
      '## Root cause hypotheses',
      `- ${fundamentals[1]}`,
      `- ${system[3]}`,
      `- ${failures[1]}`,
      '',
      '## Strategy',
      'Use a narrow, measurable intervention: clarify the baseline, map the system, remove the most predictable failure path, and run a reversible test.',
      '',
      '## Next steps',
      ...nextSteps.map((step, index) => `${index + 1}. ${step}`),
      '',
      '## Risks',
      '- Acting before measuring the baseline',
      '- Optimizing a local metric while worsening the whole system',
      '- Scaling a test before learning from it',
      '',
      '## Thinking-model insights',
      '- Musk: reduce the work to fundamentals and constraints.',
      '- Meadows: find the feedback loop and leverage point.',
      '- Munger: invert the problem and remove predictable failure.',
      '- Kahneman: size the bet by evidence, not confidence.',
      '- Taleb: cap downside and preserve optionality.',
      `- Senge: ${learning[0]}`,
    ].join('\n'),
    keyInsight: 'The safest useful move is a reversible experiment tied to a clear baseline and learning loop.',
    practicalAction: robustness[0],
    confidence: 0.76,
    risks: ['Weak baseline', 'Local optimization', 'Premature scaling'],
  };
}
