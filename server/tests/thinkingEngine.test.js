import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeProblem, classifyProblem, isMeaningfulProblem } from '../engine/thinkingEngine.js';

test('rejects empty and weird invalid input', () => {
  assert.equal(isMeaningfulProblem(''), false);
  assert.equal(isMeaningfulProblem('!!!!!!!!!!!!!!!!!?????'), false);
  assert.equal(isMeaningfulProblem('short problem'), false);
});

test('accepts normal and long concrete input', () => {
  assert.equal(isMeaningfulProblem('We are losing users during onboarding and need to improve activation.'), true);
  assert.equal(isMeaningfulProblem('Our signup conversion dropped after adding verification. '.repeat(80)), true);
});

test('classifies product problems from user and onboarding signals', () => {
  const result = classifyProblem('Users abandon onboarding after email verification and product activation is falling.', 'auto');

  assert.equal(result.type, 'product');
  assert.equal(result.domain, 'Product / Design');
  assert.ok(result.tags.includes('abandon') || result.tags.includes('onboarding'));
});

test('produces required output sections and thinking-model insights', () => {
  const result = analyzeProblem(
    'We are losing 15% of users during onboarding at email verification and need a practical plan.',
    'auto'
  );

  assert.equal(result.classification.type, 'product');
  assert.match(result.synthesis.analysis, /## Problem breakdown/);
  assert.match(result.synthesis.analysis, /## Root cause hypotheses/);
  assert.match(result.synthesis.analysis, /## Strategy/);
  assert.match(result.synthesis.analysis, /## Next steps/);
  assert.match(result.synthesis.analysis, /## Risks/);
  assert.match(result.synthesis.analysis, /## Thinking-model insights/);
  assert.match(result.synthesis.analysis, /Musk/);
  assert.match(result.synthesis.analysis, /Meadows/);
  assert.match(result.synthesis.analysis, /Munger/);
  assert.match(result.synthesis.analysis, /Kahneman/);
  assert.match(result.synthesis.analysis, /Taleb/);
  assert.match(result.synthesis.analysis, /Senge/);
});
