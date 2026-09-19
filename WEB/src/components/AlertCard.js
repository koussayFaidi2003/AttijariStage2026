// =========================================================
// ALERT CARD COMPONENT
// =========================================================

import { getRelativeTime } from '../utils/formatters.js';
import { getStatusBadgeHTML } from './StatusBadge.js';
import { icons } from '../utils/icons.js';

export function createAlertCard(alert, onAction = null) {
  const el = document.createElement('div');
  el.className = 'alert-card';
  el.dataset.alertId = alert.id;

  const relTime = getRelativeTime(alert.time);

  el.innerHTML = `
    <div class="severity-bar ${alert.severity}"></div>
    <div class="alert-card-body">
      <div class="alert-card-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="alert-device">${alert.device}</span>
          ${getStatusBadgeHTML(alert.severity)}
        </div>
        <span class="alert-time">${relTime}</span>
      </div>
      <div class="alert-message">
        <div style="font-weight: 600; color: var(--color-text-primary); margin-bottom: 3px;">${alert.title}</div>
        <div>${alert.message}</div>
      </div>
      <div class="alert-footer">
        <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-muted); font-weight: 600;">
          Category: ${alert.category}
        </span>
        <button class="btn btn-ghost btn-sm alert-action-btn" style="padding: 2px 8px; font-size: 12px; gap: 4px;">
          <span>Investigate</span>
          ${icons.arrowRight}
        </button>
      </div>
    </div>
  `;

  const btn = el.querySelector('.alert-action-btn');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (onAction) onAction(alert);
  });

  el.addEventListener('click', () => {
    if (onAction) onAction(alert);
  });

  return el;
}
