import { navigate } from '../utils/router.js';

export function renderError(app) {
  const errorMsg = sessionStorage.getItem('thinker_error') || 'Something went wrong';

  app.innerHTML = `
    <div class="error-view view-enter">
      <div class="glass-card error-card">
        <div class="error-icon">⚠️</div>
        <h2>Analysis Failed</h2>
        <p>${errorMsg}</p>
        <button class="btn btn-primary" id="retry-btn">Try Again</button>
      </div>
    </div>
  `;

  document.getElementById('retry-btn').addEventListener('click', () => {
    sessionStorage.removeItem('thinker_error');
    navigate('/analyze');
  });
}
