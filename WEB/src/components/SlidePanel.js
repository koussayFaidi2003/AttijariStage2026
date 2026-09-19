// =========================================================
// SLIDE PANEL COMPONENT — Right-side Drawer
// =========================================================

import { icons } from '../utils/icons.js';

export function openSlidePanel({ title, subtitle = '', contentHTML = '', width = '520px', onClose = null, onMounted = null }) {
  let container = document.getElementById('app-slide-panel-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'app-slide-panel-container';
    document.body.appendChild(container);
  }

  container.innerHTML = `
    <div class="slide-panel-overlay" id="panel-overlay"></div>
    <div class="slide-panel" id="panel-drawer" style="width: ${width};">
      <div class="slide-panel-header">
        <div>
          <div class="modal-title" style="font-size: var(--font-size-lg);">${title}</div>
          ${subtitle ? `<div style="font-size: var(--font-size-xs); color: var(--color-text-muted); margin-top: 2px;">${subtitle}</div>` : ''}
        </div>
        <button class="modal-close" id="panel-close-btn" aria-label="Close drawer">
          ${icons.x}
        </button>
      </div>
      <div class="slide-panel-body" id="panel-body">
        ${contentHTML}
      </div>
    </div>
  `;

  const overlay = container.querySelector('#panel-overlay');
  const drawer = container.querySelector('#panel-drawer');
  const closeBtn = container.querySelector('#panel-close-btn');
  const bodyEl = container.querySelector('#panel-body');

  function close() {
    overlay.classList.remove('active');
    drawer.classList.remove('active');
    document.removeEventListener('keydown', handleEsc);
    setTimeout(() => {
      container.innerHTML = '';
      if (onClose) onClose();
    }, 300);
  }

  function handleEsc(e) {
    if (e.key === 'Escape') close();
  }

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', handleEsc);

  requestAnimationFrame(() => {
    overlay.classList.add('active');
    drawer.classList.add('active');
    if (onMounted) onMounted(bodyEl);
  });

  return { close, body: bodyEl };
}
