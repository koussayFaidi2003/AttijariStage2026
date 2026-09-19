// =========================================================
// SIDEBAR COMPONENT — Collapsible Navigation
// =========================================================

import { getState, setState, subscribe } from '../state.js';
import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

export function createSidebar() {
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.id = 'app-sidebar';

  const navSections = [
    {
      title: 'Executive',
      items: [
        { label: 'Executive Cockpit', route: '#/cockpit', icon: icons.gauge },
        { label: 'Decision Center', route: '#/decision', icon: icons.brain },
      ]
    },
    {
      title: 'Operations',
      items: [
        { label: 'Analytics Lab', route: '#/analytics', icon: icons.barChart },
        { label: 'Live Network', route: '#/network', icon: icons.network },
        { label: 'Command Center', route: '#/command', icon: icons.monitor },
      ]
    },
    {
      title: 'Intelligence',
      items: [
        { label: 'Global Radar', route: '#/radar', icon: icons.radar },
        { label: 'Executive Reports', route: '#/reports', icon: icons.fileText },
      ]
    },
    {
      title: 'System',
      items: [
        { label: 'My Profile', route: '#/profile', icon: icons.user },
        { label: 'Settings', route: '#/settings', icon: icons.settings },
      ]
    }
  ];

  function render() {
    const state = getState();
    const isCollapsed = state.sidebarCollapsed;
    const currentRoute = state.currentRoute;

    if (isCollapsed) {
      sidebar.classList.add('collapsed');
    } else {
      sidebar.classList.remove('collapsed');
    }

    sidebar.innerHTML = `
      <div class="sidebar-header">
        <div class="sidebar-logo">
          <img src="/logo.png" alt="Attijari Logo" style="width: 24px; height: 24px; object-fit: contain; border-radius: 4px;" onerror="this.outerHTML='${icons.shield.replace(/"/g, "'")}'" />
        </div>
        <div class="sidebar-brand">
          <span class="sidebar-brand-name">ATTIJARI PORTAL</span>
          <span class="sidebar-brand-sub">Network Intelligence</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        ${navSections.map(section => `
          <div class="sidebar-section">
            <div class="sidebar-section-title">${section.title}</div>
            ${section.items.map(item => {
              const isActive = currentRoute === item.route;
              return `
                <div class="sidebar-nav-item ${isActive ? 'active' : ''}" data-route="${item.route}" title="${item.label}">
                  <span class="sidebar-nav-icon">${item.icon}</span>
                  <span class="sidebar-nav-label">${item.label}</span>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-collapse-btn" id="sidebar-toggle-btn" title="Toggle sidebar">
          <span style="display: flex; align-items: center; justify-content: center;">
            ${icons.panelLeft}
          </span>
          <span class="sidebar-collapse-label">Collapse Menu</span>
        </div>
      </div>
    `;

    // Add navigation listeners
    sidebar.querySelectorAll('.sidebar-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const route = item.dataset.route;
        // Close mobile drawer if open
        if (state.sidebarMobileOpen) {
          setState({ sidebarMobileOpen: false });
        }
        navigate(route);
      });
    });

    // Toggle collapse listener
    const toggleBtn = sidebar.querySelector('#sidebar-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const collapsed = !getState().sidebarCollapsed;
        setState({ sidebarCollapsed: collapsed });
        const appLayout = document.querySelector('.app-layout');
        if (appLayout) {
          if (collapsed) appLayout.classList.add('sidebar-collapsed');
          else appLayout.classList.remove('sidebar-collapsed');
        }
        render();
      });
    }
  }

  // Subscribe to route and collapse changes
  subscribe('currentRoute', () => render());
  subscribe('sidebarCollapsed', () => render());

  render();
  return sidebar;
}
