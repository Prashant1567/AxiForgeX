import { STAGES } from '../config.js';
import { renderMarkdown } from '../utils/markdown.js';
import { navigate } from '../utils/router.js';

export function renderResults(app) {
  const resultsRaw = sessionStorage.getItem('thinker_results');
  const problem = sessionStorage.getItem('thinker_problem');

  if (!resultsRaw || !problem) {
    navigate('/');
    return;
  }

  const results = JSON.parse(resultsRaw);
  const synthesis = results.synthesis;

  // Build analysis cards
  const cardsHTML = STAGES.filter(s => s.id !== 'classification').map(stage => {
    const data = results[stage.id];
    if (!data) return '';

    const risksHTML = (data.risks || []).map(r =>
      `<span class="badge badge-rose">${r}</span>`
    ).join('');

    const confidence = Math.round((data.confidence || 0) * 100);

    return `
      <div class="glass-card analysis-card animate-fade-in-up">
        <div class="analysis-header" data-toggle="${stage.id}">
          <div class="analysis-header-left">
            <div class="analysis-icon badge-${stage.color}" style="background:var(--accent-${stage.color}-glow);">
              ${stage.icon}
            </div>
            <div>
              <h4>${stage.name}</h4>
              <span class="lens-name">${stage.lens} lens</span>
            </div>
          </div>
          <span class="chevron" id="chevron-${stage.id}">▼</span>
        </div>
        <div class="analysis-body" id="body-${stage.id}">
          ${data.headline ? `<div class="headline">💡 ${data.headline}</div>` : ''}
          <div class="analysis-text">${renderMarkdown(data.analysis || '')}</div>
          ${data.keyInsight ? `
            <div class="insight-box key-insight">
              <h5>🔑 Key Insight</h5>
              <p>${data.keyInsight}</p>
            </div>
          ` : ''}
          ${data.practicalAction ? `
            <div class="insight-box action">
              <h5>⚡ Practical Action</h5>
              <p>${data.practicalAction}</p>
            </div>
          ` : ''}
          ${risksHTML ? `
            <div class="risk-tags">${risksHTML}</div>
          ` : ''}
          ${confidence > 0 ? `
            <div class="confidence-bar">
              <div class="bar-bg"><div class="bar-fill" style="width:${confidence}%"></div></div>
              <div class="confidence-label"><span>Confidence</span><span>${confidence}%</span></div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  // Summary
  const classification = results.classification || {};
  const summaryBadges = [
    classification.type ? `<span class="badge">${classification.type}</span>` : '',
    classification.complexity ? `<span class="badge badge-amber">${classification.complexity} complexity</span>` : '',
  ].filter(Boolean).join('');

  app.innerHTML = `
    <div class="results-view view-enter">
      <div class="results-header">
        <span class="badge badge-emerald">Analysis Complete</span>
        <h2>Your Decision Brief</h2>
        <p>Problem analyzed through ${STAGES.length - 1} thinking models</p>
      </div>
      <div class="results-container">
        <div class="glass-card summary-card animate-fade-in-up">
          <h3>${synthesis?.headline || 'Strategy Overview'}</h3>
          <div class="summary-meta">${summaryBadges}</div>
          <div class="summary-body">${renderMarkdown(synthesis?.analysis || 'Analysis complete. See detailed breakdowns below.')}</div>
          ${synthesis?.practicalAction ? `
            <div class="insight-box action" style="margin-top:var(--space-lg);">
              <h5>⚡ Top Priority Action</h5>
              <p>${synthesis.practicalAction}</p>
            </div>
          ` : ''}
        </div>
        ${cardsHTML}
        <div class="export-bar">
          <button class="btn btn-ghost btn-sm" id="copy-btn">📋 Copy Full Brief</button>
          <button class="btn btn-ghost btn-sm" id="new-btn">⚡ New Analysis</button>
        </div>
      </div>
    </div>
  `;

  // Toggle cards
  document.querySelectorAll('.analysis-header').forEach(header => {
    header.addEventListener('click', () => {
      const id = header.dataset.toggle;
      const body = document.getElementById(`body-${id}`);
      const chevron = document.getElementById(`chevron-${id}`);
      body.classList.toggle('open');
      chevron.classList.toggle('open');
    });
  });

  // Auto-expand first card
  const firstStage = STAGES.find(s => s.id !== 'classification' && results[s.id]);
  if (firstStage) {
    document.getElementById(`body-${firstStage.id}`)?.classList.add('open');
    document.getElementById(`chevron-${firstStage.id}`)?.classList.add('open');
  }

  // Copy
  document.getElementById('copy-btn').addEventListener('click', () => {
    const text = buildPlainText(results, problem);
    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to clipboard!');
    });
  });

  // New analysis
  document.getElementById('new-btn').addEventListener('click', () => {
    sessionStorage.removeItem('thinker_results');
    navigate('/analyze');
  });
}

function buildPlainText(results, problem) {
  let text = `# THINKING MODELS PLAYBOOK — DECISION BRIEF\n\n`;
  text += `## Problem\n${problem}\n\n`;

  for (const stage of STAGES) {
    const data = results[stage.id];
    if (!data) continue;
    text += `## ${stage.name} (${stage.lens})\n`;
    if (data.headline) text += `**${data.headline}**\n\n`;
    if (data.analysis) text += `${data.analysis}\n\n`;
    if (data.keyInsight) text += `Key Insight: ${data.keyInsight}\n`;
    if (data.practicalAction) text += `Action: ${data.practicalAction}\n`;
    if (data.risks?.length) text += `Risks: ${data.risks.join(', ')}\n`;
    text += '\n---\n\n';
  }
  return text;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}
