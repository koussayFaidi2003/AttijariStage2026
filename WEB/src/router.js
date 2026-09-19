// =========================================================
// ROUTER — Hash-based SPA Router
// =========================================================

import { getState, setState } from './state.js';

const routes = {};
let currentCleanup = null;

export function registerRoute(hash, renderFn) {
  routes[hash] = renderFn;
}

export function navigate(hash) {
  window.location.hash = hash;
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);
  // Set initial route
  if (!window.location.hash) {
    window.location.hash = '#/login';
  }
  handleRoute();
}

function handleRoute() {
  const hash = window.location.hash || '#/login';
  const state = getState();

  // Route guard: redirect to login if not authenticated
  if (!state.isAuthenticated && hash !== '#/login') {
    window.location.hash = '#/login';
    return;
  }

  // Redirect to cockpit if authenticated and on login
  if (state.isAuthenticated && hash === '#/login') {
    window.location.hash = '#/cockpit';
    return;
  }

  setState({ currentRoute: hash });

  const routeFn = routes[hash];
  if (!routeFn) {
    // Default: show cockpit or login
    if (state.isAuthenticated) {
      window.location.hash = '#/cockpit';
    } else {
      window.location.hash = '#/login';
    }
    return;
  }

  // Run cleanup of previous page
  if (currentCleanup && typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  // Determine content container
  const contentEl = document.getElementById('page-content');
  const appEl = document.getElementById('app');

  if (hash === '#/login') {
    // Login page takes full screen
    appEl.innerHTML = '';
    const cleanup = routeFn(appEl);
    if (typeof cleanup === 'function') currentCleanup = cleanup;
  } else {
    // Ensure layout is rendered
    if (!document.getElementById('page-content')) {
      const { renderLayout } = routes['__layout__'] || {};
      if (renderLayout) renderLayout(appEl);
    }
    const pageContent = document.getElementById('page-content');
    if (pageContent) {
      // Add exit animation
      pageContent.classList.add('page-exit');
      setTimeout(() => {
        pageContent.classList.remove('page-exit');
        pageContent.innerHTML = '';
        const cleanup = routeFn(pageContent);
        if (typeof cleanup === 'function') currentCleanup = cleanup;
        pageContent.classList.add('page-enter');
        setTimeout(() => pageContent.classList.remove('page-enter'), 400);
      }, 150);
    }
  }
}

export function registerLayout(renderFn) {
  routes['__layout__'] = { renderLayout: renderFn };
}

export function getCurrentRoute() {
  return window.location.hash || '#/login';
}
