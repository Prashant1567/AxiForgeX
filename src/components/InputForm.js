import { navigate } from '../utils/router.js';
import { DOMAINS } from '../config.js';

export function renderInputForm(app) {
  const domainOptions = DOMAINS.map(d =>
    `<option value="${d.value}">${d.label}</option>`
  ).join('');

  app.innerHTML = `
    <div class="input-view view-enter">
      <div class="glass-card input-card">
        <h2>Describe Your Problem</h2>
        <p class="subtitle">Be specific. The more context you give, the sharper the analysis.</p>
        <form id="analyze-form">
          <div class="form-group">
            <label class="label" for="problem-input">Problem or Goal</label>
            <textarea
              class="textarea"
              id="problem-input"
              placeholder="e.g. We're losing 15% of users during onboarding. Our signup flow has 5 steps and we suspect step 3 (email verification) is the bottleneck. We need to improve conversion without compromising security."
              rows="6"
              minlength="20"
              required
            ></textarea>
            <div class="char-count" id="char-count">0 characters (minimum 20)</div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="label" for="domain-select">Domain</label>
              <select class="select" id="domain-select">
                ${domainOptions}
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="back-link" id="back-btn">← Back</button>
            <button type="submit" class="btn btn-primary" id="submit-btn" disabled>
              <span>⚡</span> Run Analysis
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  const textarea = document.getElementById('problem-input');
  const charCount = document.getElementById('char-count');
  const submitBtn = document.getElementById('submit-btn');

  textarea.addEventListener('input', () => {
    const len = textarea.value.trim().length;
    charCount.textContent = `${len} characters${len < 20 ? ' (minimum 20)' : ''}`;
    charCount.classList.toggle('warn', len > 0 && len < 20);
    submitBtn.disabled = len < 20;
  });

  document.getElementById('back-btn').addEventListener('click', () => {
    navigate('/');
  });

  document.getElementById('analyze-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const problem = textarea.value.trim();
    const domain = document.getElementById('domain-select').value;
    if (problem.length < 20) return;

    // Store in sessionStorage for the processing view
    sessionStorage.setItem('thinker_problem', problem);
    sessionStorage.setItem('thinker_domain', domain);
    navigate('/processing');
  });

  // Focus textarea
  setTimeout(() => textarea.focus(), 300);
}
