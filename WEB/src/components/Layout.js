// =========================================================
// LAYOUT COMPONENT — Application Shell
// =========================================================

import { createSidebar } from './Sidebar.js';
import { createTopbar } from './Topbar.js';
import { getState, setState } from '../state.js';

export function renderLayout(mountEl) {
  mountEl.innerHTML = `
    <div class="app-layout" id="app-shell">
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
      <div class="main-area">
        <main class="content" id="page-content"></main>
      </div>
    </div>
  `;

  const shell = mountEl.querySelector('#app-shell');
  const mainArea = mountEl.querySelector('.main-area');
  const overlay = mountEl.querySelector('#sidebar-overlay');

  // Insert sidebar before mainArea
  const sidebar = createSidebar();
  shell.insertBefore(sidebar, mainArea);

  // Insert topbar into mainArea before page-content
  const topbar = createTopbar();
  const pageContent = mountEl.querySelector('#page-content');
  mainArea.insertBefore(topbar, pageContent);

  // Overlay click closes mobile sidebar
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    setState({ sidebarMobileOpen: false });
  });

  return shell;
}
