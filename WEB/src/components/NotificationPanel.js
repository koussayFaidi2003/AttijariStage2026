// =========================================================
// NOTIFICATION PANEL COMPONENT — Dropdown for Topbar
// =========================================================

import { getState, setState } from '../state.js';
import { icons } from '../utils/icons.js';

export function createNotificationPanel() {
  const panel = document.createElement('div');
  panel.className = 'notification-panel';
  panel.id = 'topbar-notification-panel';

  function renderContent() {
    const state = getState();
    const list = state.notifications || [];
    const unreadCount = list.filter(n => !n.read).length;

    panel.innerHTML = `
      <div class="notification-panel-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 600; font-size: var(--font-size-sm);">Notifications</span>
          ${unreadCount > 0 ? `<span class="badge badge-critical" style="font-size: 10px; padding: 1px 6px;">${unreadCount} new</span>` : ''}
        </div>
        ${unreadCount > 0 ? `<button class="btn btn-ghost btn-sm mark-read-btn" style="padding: 2px 6px; font-size: 11px;">Mark read</button>` : ''}
      </div>
      <div class="notification-list">
        ${list.length === 0 ? `
          <div style="padding: var(--space-6); text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm);">
            No new notifications
          </div>
        ` : list.map(item => `
          <div class="notification-item ${item.read ? 'read' : 'unread'}" data-id="${item.id}" style="${item.read ? 'opacity: 0.6;' : ''}">
            <span class="notification-dot status-dot ${item.type}"></span>
            <div class="notification-content">
              <div class="notification-text" style="${item.read ? '' : 'font-weight: 500;'}">${item.text}</div>
              <div class="notification-time">${item.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const markBtn = panel.querySelector('.mark-read-btn');
    if (markBtn) {
      markBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const updated = list.map(n => ({ ...n, read: true }));
        setState({ notifications: updated });
        renderContent();
      });
    }

    panel.querySelectorAll('.notification-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.id);
        const updated = list.map(n => n.id === id ? { ...n, read: true } : n);
        setState({ notifications: updated });
        renderContent();
      });
    });
  }

  renderContent();
  return { element: panel, update: renderContent };
}
