import { navigate } from '../utils/router.js';

export function renderLanding(app) {
  app.innerHTML = `
    <div class="landing view-enter">
      <div class="landing-badge">
        <span class="badge">AI-Powered Decision Engine</span>
      </div>
      <h1>Think Deeper.<br><span class="text-gradient">Act Sharper.</span></h1>
      <p class="landing-sub">
        Analyze any problem through 7 structured thinking models and 6 expert lenses. 
        Get actionable strategy — not generic advice.
      </p>
      <button class="btn btn-primary" id="cta-analyze">
        <span>⚡</span> Analyze a Problem
      </button>
      <div class="landing-features">
        <div class="glass-card landing-feature animate-fade-in-up delay-1">
          <div class="landing-feature-icon">🔬</div>
          <h3>7 Thinking Models</h3>
          <p>First principles, systems, inversion, and more</p>
        </div>
        <div class="glass-card landing-feature animate-fade-in-up delay-2">
          <div class="landing-feature-icon">🧠</div>
          <h3>6 Expert Lenses</h3>
          <p>Musk, Munger, Kahneman, Taleb, Meadows, Senge</p>
        </div>
        <div class="glass-card landing-feature animate-fade-in-up delay-3">
          <div class="landing-feature-icon">⚡</div>
          <h3>Actionable Output</h3>
          <p>Strategy, next steps, risks, and trade-offs</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById('cta-analyze').addEventListener('click', () => {
    navigate('/analyze');
  });
}
