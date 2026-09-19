// =========================================================
// TOPBAR COMPONENT
// =========================================================

import { getState, setState, subscribe, logout } from '../state.js';
import { getTheme, toggleTheme } from '../theme.js';
import { icons } from '../utils/icons.js';
import { formatDate } from '../utils/formatters.js';
import { openSearchOverlay } from './SearchOverlay.js';
import { createNotificationPanel } from './NotificationPanel.js';
import { navigate } from '../router.js';

export function createTopbar() {
  const topbar = document.createElement('header');
  topbar.className = 'topbar';
  topbar.id = 'app-topbar';

  const routeTitles = {
    '#/cockpit': { title: 'Executive Cockpit', crumb: 'Attijari Hub / Cockpit' },
    '#/decision': { title: 'Decision Center', crumb: 'Intelligence / Signals & Mitigations' },
    '#/analytics': { title: 'Analytics Lab', crumb: 'Business Intelligence / Power BI' },
    '#/network': { title: 'Live Network Topology', crumb: 'GNS3 Cluster / Infrastructure' },
    '#/command': { title: 'Command Center', crumb: 'Operations / Telemetry & Interfaces' },
    '#/radar': { title: 'Global Radar', crumb: 'Intelligence / Cybersecurity & News' },
    '#/reports': { title: 'Executive Reports', crumb: 'Governance / Periodic Audits' },
    '#/profile': { title: 'User Profile', crumb: 'Account / Preferences' },
    '#/settings': { title: 'Portal Settings', crumb: 'System / Configuration' },
  };

  let notificationPanelObj = null;

  function render() {
    const state = getState();
    const route = state.currentRoute || '#/cockpit';
    const info = routeTitles[route] || { title: 'Network Operations', crumb: 'Attijari Hub' };
    const user = state.currentUser || { name: 'Koussay Faidi', role: 'Network Manager', roleId: 'network_manager' };
    const unreadCount = (state.notifications || []).filter(n => !n.read).length;
    const currentTheme = getTheme();
    const todayStr = formatDate(new Date());

    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="topbar-mobile-menu-btn" title="Open navigation">
          ${icons.menu}
        </button>
        <div>
          <div class="topbar-title">${info.title}</div>
          <div class="topbar-breadcrumb">${info.crumb}</div>
        </div>
      </div>

      <div class="topbar-right">
        <div class="topbar-date">${todayStr}</div>

        <!-- Quick Search -->
        <button class="topbar-btn" id="topbar-search-btn" title="Quick Search (Ctrl+K)">
          ${icons.search}
        </button>

        <!-- Theme Toggle -->
        <button class="topbar-btn" id="topbar-theme-btn" title="Switch Theme">
          ${currentTheme === 'dark' ? icons.sun : icons.moon}
        </button>

        <!-- Notifications with Dropdown -->
        <div style="position: relative;">
          <button class="topbar-btn" id="topbar-bell-btn" title="Notifications">
            ${icons.bell}
            ${unreadCount > 0 ? `<span class="topbar-badge"></span>` : ''}
          </button>
          <div id="topbar-notification-anchor"></div>
        </div>

        <!-- User Profile Dropdown / Quick Switch -->
        <div class="topbar-user" id="topbar-user-trigger" title="User menu">
          <div class="topbar-avatar">
            ${user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div class="topbar-user-info">
            <span class="topbar-user-name">${user.name}</span>
            <span class="topbar-user-role">${user.role}</span>
          </div>
          <span style="color: var(--color-text-muted);">${icons.chevronDown}</span>
        </div>
      </div>
    `;

    // Notification Panel
    const notifAnchor = topbar.querySelector('#topbar-notification-anchor');
    notificationPanelObj = createNotificationPanel();
    notifAnchor.appendChild(notificationPanelObj.element);

    const bellBtn = topbar.querySelector('#topbar-bell-btn');
    bellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notificationPanelObj.element.classList.toggle('active');
    });

    // Close notification panel if clicked outside
    document.addEventListener('click', (e) => {
      if (!topbar.contains(e.target)) {
        notificationPanelObj.element.classList.remove('active');
      }
    });

    // Search button
    topbar.querySelector('#topbar-search-btn').addEventListener('click', () => {
      openSearchOverlay();
    });

    // Theme toggle
    topbar.querySelector('#topbar-theme-btn').addEventListener('click', () => {
      toggleTheme();
      render();
    });

    // Mobile menu toggle
    const mobileBtn = topbar.querySelector('#topbar-mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        const sidebar = document.getElementById('app-sidebar');
        if (sidebar) {
          sidebar.classList.toggle('mobile-open');
        }
      });
    }

    // User trigger -> quick menu modal or profile navigation
    const userTrigger = topbar.querySelector('#topbar-user-trigger');
    userTrigger.addEventListener('click', () => {
      navigate('#/profile');
    });
  }

  // Keyboard shortcut Ctrl+K for search
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearchOverlay();
    }
  });

  subscribe('currentRoute', () => render());
  subscribe('currentUser', () => render());
  subscribe('notifications', () => {
    if (notificationPanelObj) notificationPanelObj.update();
  });

  render();
  return topbar;
}
