// =========================================================
// SEARCH OVERLAY COMPONENT — Quick Command Palette
// =========================================================

import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

export function openSearchOverlay() {
  let overlay = document.getElementById('app-search-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'app-search-overlay';
    overlay.className = 'search-overlay';
    document.body.appendChild(overlay);
  }

  const searchableItems = [
    { title: 'Executive Cockpit', category: 'Navigation', route: '#/cockpit', icon: icons.gauge, desc: 'Executive dashboard, network pulse and alerts' },
    { title: 'Decision Center', category: 'Intelligence', route: '#/decision', icon: icons.brain, desc: 'Root-cause signals, impact analysis and actions' },
    { title: 'Analytics Lab', category: 'Analytics', route: '#/analytics', icon: icons.barChart, desc: 'Power BI embedded reports and interactive telemetry' },
    { title: 'Live Network Topology', category: 'Operations', route: '#/network', icon: icons.network, desc: 'Interactive GNS3 FortiGate cluster map and links' },
    { title: 'Command Center', category: 'Operations', route: '#/command', icon: icons.monitor, desc: 'Full interface telemetry, VPN status & event timeline' },
    { title: 'Global Radar', category: 'Intelligence', route: '#/radar', icon: icons.radar, desc: 'Curated cybersecurity and financial tech news' },
    { title: 'Executive Reports', category: 'Reporting', route: '#/reports', icon: icons.fileText, desc: 'Periodic audits, compliance summaries and PDF exports' },
    { title: 'SiegeFW (Hub Gateway)', category: 'Device', route: '#/network', icon: icons.server, desc: 'IP: 192.168.245.1 • FortiOS 7.4.3 • CPU: 42%' },
    { title: 'AG1FW (Branch 1)', category: 'Device', route: '#/network', icon: icons.server, desc: 'IP: 192.168.245.2 • FortiOS 7.4.3 • CPU: 58%' },
    { title: 'AG2FW (Branch 2)', category: 'Device', route: '#/network', icon: icons.server, desc: 'IP: 192.168.245.3 • FortiOS 7.4.3 • CPU: 88% (High)' },
    { title: 'VPN Tunnel Siege-AG1', category: 'VPN', route: '#/command', icon: icons.lock, desc: 'Status: Up • Latency: 12ms • Loss: 0%' },
    { title: 'VPN Tunnel Siege-AG2', category: 'VPN', route: '#/command', icon: icons.lock, desc: 'Status: Up • Latency: 45ms • Loss: 0.8%' },
    { title: 'Profile Settings', category: 'Account', route: '#/profile', icon: icons.user, desc: 'User preferences, department and role focus' },
    { title: 'System Settings', category: 'Configuration', route: '#/settings', icon: icons.settings, desc: 'Theme, notification triggers and portal appearance' },
  ];

  overlay.innerHTML = `
    <div class="search-container">
      <div class="search-input-wrapper">
        ${icons.search}
        <input type="text" id="global-search-input" placeholder="Type a command, page, device, or metric..." autofocus />
        <button class="btn btn-ghost btn-icon btn-sm" id="search-close-btn" style="color: var(--color-text-muted);">
          ${icons.x}
        </button>
      </div>
      <div class="search-results" id="search-results-list"></div>
      <div style="padding: var(--space-3) var(--space-5); border-top: 1px solid var(--color-border); font-size: 11px; color: var(--color-text-muted); display: flex; justify-content: space-between;">
        <span>Navigation: <kbd style="background: var(--color-bg-secondary); padding: 1px 5px; border-radius: 3px; border: 1px solid var(--color-border);">ESC</kbd> to close</span>
        <span>Attijari Network Intelligence</span>
      </div>
    </div>
  `;

  const input = overlay.querySelector('#global-search-input');
  const resultsContainer = overlay.querySelector('#search-results-list');
  const closeBtn = overlay.querySelector('#search-close-btn');

  function renderList(query = '') {
    const q = query.toLowerCase().trim();
    const filtered = q === '' 
      ? searchableItems.slice(0, 7)
      : searchableItems.filter(item => 
          item.title.toLowerCase().includes(q) || 
          item.desc.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `
        <div style="padding: var(--space-6); text-align: center; color: var(--color-text-muted); font-size: var(--font-size-sm);">
          No results found for "${query}"
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = filtered.map((item, idx) => `
      <div class="search-result-item" data-route="${item.route}" tabindex="0">
        <div class="search-result-icon">
          ${item.icon}
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-weight: 600; font-size: var(--font-size-sm); color: var(--color-text-primary);">${item.title}</span>
            <span style="font-size: 10px; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: var(--color-bg-tertiary); color: var(--color-text-muted);">${item.category}</span>
          </div>
          <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${item.desc}</div>
        </div>
      </div>
    `).join('');

    resultsContainer.querySelectorAll('.search-result-item').forEach(el => {
      el.addEventListener('click', () => {
        close();
        navigate(el.dataset.route);
      });
    });
  }

  function close() {
    overlay.classList.remove('active');
    document.removeEventListener('keydown', handleKeyDown);
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') close();
  }

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', handleKeyDown);

  input.addEventListener('input', (e) => {
    renderList(e.target.value);
  });

  requestAnimationFrame(() => {
    overlay.classList.add('active');
    input.focus();
    renderList('');
  });
}
