// =========================================================
// QUICK ACTIONS COMPONENT
// =========================================================

import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

export function createQuickActions(actions = null) {
  const container = document.createElement('div');
  container.className = 'grid grid-4';
  container.style.gap = 'var(--space-4)';

  const defaultActions = [
    {
      id: 'network',
      label: 'Inspect Live Topology',
      desc: 'Interactive GNS3 FortiGate cluster map',
      icon: icons.network,
      route: '#/network',
      badge: 'Interactive',
    },
    {
      id: 'decision',
      label: 'Decision Intelligence',
      desc: 'Correlated telemetry & mitigation signals',
      icon: icons.brain,
      route: '#/decision',
      badge: 'AI Assisted',
    },
    {
      id: 'analytics',
      label: 'Analytics Lab',
      desc: 'Power BI executive dashboards',
      icon: icons.barChart,
      route: '#/analytics',
      badge: 'Power BI',
    },
    {
      id: 'reports',
      label: 'Executive Reports',
      desc: 'Audit logs, daily briefs & compliance',
      icon: icons.fileText,
      route: '#/reports',
      badge: 'Daily Ready',
    }
  ];

  const items = actions || defaultActions;

  items.forEach(act => {
    const item = document.createElement('div');
    item.className = 'quick-action';
    item.innerHTML = `
      <div class="quick-action-icon">
        ${act.icon}
      </div>
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
          <span class="quick-action-label">${act.label}</span>
          ${act.badge ? `<span style="font-size: 10px; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: var(--color-primary-light); color: var(--color-primary); font-weight: 600;">${act.badge}</span>` : ''}
        </div>
        ${act.desc ? `<div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${act.desc}</div>` : ''}
      </div>
    `;

    item.addEventListener('click', () => {
      if (act.route) navigate(act.route);
    });

    container.appendChild(item);
  });

  return container;
}
