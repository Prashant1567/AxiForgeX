import { STAGES } from '../config.js';
import { analyzeStream } from '../utils/api.js';
import { navigate } from '../utils/router.js';

export function renderProcessing(app) {
  const problem = sessionStorage.getItem('thinker_problem');
  const domain = sessionStorage.getItem('thinker_domain') || 'auto';

  if (!problem) {
    navigate('/analyze');
    return;
  }

  const stagesHTML = STAGES.map((stage, i) => `
    <div class="stage-item" id="stage-${stage.id}" data-stage="${stage.id}">
      <div class="stage-indicator">${i + 1}</div>
      <div class="stage-content">
        <h4>${stage.icon} ${stage.name}</h4>
        <div class="stage-lens">${stage.lens} lens</div>
        <div class="stage-preview" id="preview-${stage.id}" style="display:none;"></div>
      </div>
      ${i < STAGES.length - 1 ? '<div class="stage-connector"></div>' : ''}
    </div>
  `).join('');

  app.innerHTML = `
    <div class="processing-view view-enter">
      <div class="processing-header">
        <div class="orbit-container">
          <div class="orbit-center">🧠</div>
          <div class="orbit-dot" style="background:var(--accent-blue)"></div>
          <div class="orbit-dot"></div>
          <div class="orbit-dot"></div>
          <div class="orbit-dot"></div>
          <div class="orbit-dot"></div>
          <div class="orbit-dot"></div>
        </div>
        <h2>Analyzing Your Problem</h2>
        <p>Running through <strong>${STAGES.length} thinking models</strong>...</p>
      </div>
      <div class="stages-timeline">
        ${stagesHTML}
      </div>
    </div>
  `;

  // Start analysis
  startAnalysis(problem, domain);
}

async function startAnalysis(problem, domain) {
  const results = {};

  try {
    await analyzeStream(problem, domain, (event) => {
      const stageEl = document.getElementById(`stage-${event.stage}`);
      if (!stageEl) return;

      if (event.status === 'started') {
        stageEl.classList.add('active');
        stageEl.classList.remove('completed');
      }

      if (event.status === 'completed') {
        stageEl.classList.remove('active');
        stageEl.classList.add('completed');
        const indicator = stageEl.querySelector('.stage-indicator');
        indicator.textContent = '✓';
        results[event.stage] = event.content;

        // Show preview
        const preview = document.getElementById(`preview-${event.stage}`);
        if (preview && event.content?.headline) {
          preview.style.display = 'block';
          preview.textContent = event.content.headline;
        }
      }

      if (event.status === 'error') {
        stageEl.classList.remove('active');
        stageEl.style.opacity = '0.5';
      }
    });

    if (!Object.keys(results).length) {
      throw new Error('Analysis did not return any completed stages. Please try again.');
    }

    // Store results and navigate
    sessionStorage.setItem('thinker_results', JSON.stringify(results));
    setTimeout(() => navigate('/results'), 800);
  } catch (err) {
    console.error('Analysis failed:', err);
    sessionStorage.setItem('thinker_error', err.message);
    navigate('/error');
  }
}
