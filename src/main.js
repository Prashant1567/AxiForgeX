import './styles/index.css';
import './styles/animations.css';
import './styles/components.css';
import { Router } from './utils/router.js';
import { renderLanding } from './components/Landing.js';
import { renderInputForm } from './components/InputForm.js';
import { renderProcessing } from './components/Processing.js';
import { renderResults } from './components/Results.js';
import { renderError } from './components/Error.js';

const app = document.getElementById('app');

const router = new Router({
  '/': () => renderLanding(app),
  '/analyze': () => renderInputForm(app),
  '/processing': () => renderProcessing(app),
  '/results': () => renderResults(app),
  '/error': () => renderError(app),
});

router.start();
