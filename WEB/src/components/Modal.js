// =========================================================
// MODAL COMPONENT
// =========================================================

import { icons } from '../utils/icons.js';

export function openModal({ title, contentHTML, maxWidth = '580px', onClose = null }) {
  // Check if existing modal overlay exists
  let overlay = document.getElementById('app-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'app-modal-overlay';
    overlay.className = 'modal-overlay';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal" style="max-width: ${maxWidth};">
      <div class="modal-header">
        <div class="modal-title">${title}</div>
        <button class="modal-close" aria-label="Close modal">
          ${icons.x}
        </button>
      </div>
      <div class="modal-body">
        ${contentHTML}
      </div>
    </div>
  `;

  function close() {
    overlay.classList.remove('active');
    document.removeEventListener('keydown', handleEsc);
    if (onClose) onClose();
  }

  function handleEsc(e) {
    if (e.key === 'Escape') close();
  }

  overlay.querySelector('.modal-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', handleEsc);

  // Trigger active after render
  requestAnimationFrame(() => {
    overlay.classList.add('active');
  });

  return { close, element: overlay.querySelector('.modal') };
}
