// Simple hash-based router
export class Router {
  constructor(routes) {
    this.routes = routes;
    this.currentView = null;
    window.addEventListener('hashchange', () => this.resolve());
  }

  resolve() {
    const hash = window.location.hash || '#/';
    const path = hash.replace('#', '');
    const route = this.routes[path] || this.routes['/'];
    if (route) {
      this.currentView = route;
      route();
    }
  }

  navigate(path) {
    window.location.hash = '#' + path;
  }

  start() {
    this.resolve();
  }
}

export function navigate(path) {
  window.location.hash = '#' + path;
}
