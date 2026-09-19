// =========================================================
// PROFILE PAGE — User Account, Persona Switcher & Interests
// =========================================================

import { getState, setState, logout } from '../state.js';
import { mockUsers } from '../data/mockUsers.js';
import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

export function renderProfile(container) {
  const state = getState();
  const user = state.currentUser || mockUsers[0];

  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">User Profile</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.user}
            <span>Account Credentials & Preferences</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Role-Based Supervision Authorization</span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-profile-logout" style="color: var(--color-critical); border-color: rgba(239, 68, 68, 0.3);">
          ${icons.logOut}
          <span>Terminate Session</span>
        </button>
      </div>
    </div>

    <!-- Main Profile Identity Card -->
    <div class="card" style="margin-bottom: var(--space-8); background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-bg-secondary) 100%);">
      <div style="display: flex; align-items: center; gap: var(--space-6); flex-wrap: wrap;">
        <div style="width: 72px; height: 72px; border-radius: var(--radius-full); background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; color: white; box-shadow: 0 4px 16px rgba(59,130,246,0.35);">
          ${user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>

        <div style="flex: 1; min-width: 260px;">
          <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 4px;">
            <h2 style="font-size: 22px; font-weight: 700; color: var(--color-text-primary); margin: 0;">${user.name}</h2>
            <span class="badge badge-primary">${user.role}</span>
          </div>
          <div style="font-size: 13px; color: var(--color-text-muted); display: flex; gap: 12px; flex-wrap: wrap;">
            <span>${user.email}</span>
            <span>&bull;</span>
            <span>Direction des Systèmes d'Information (DSI)</span>
            <span>&bull;</span>
            <span>Attijari Bank • Siège Tunis</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Switch Demo Persona Grid -->
    <div class="section">
      <div class="section-header">
        <div>
          <span class="section-title">Live Role & Persona Switcher</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Switch persona to observe dynamic role-based dashboard prioritization</div>
        </div>
      </div>

      <div class="grid grid-4" style="gap: var(--space-4);" id="persona-switch-grid">
        ${mockUsers.map(u => {
          const isCurrent = u.id === user.id;
          return `
            <div class="card interactive persona-card ${isCurrent ? 'selected' : ''}" data-user-id="${u.id}" style="${isCurrent ? 'border-color: var(--color-primary); background: var(--color-primary-light);' : ''} cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span class="badge ${isCurrent ? 'badge-primary' : 'badge-info'}" style="font-size: 10px;">${isCurrent ? 'Active Persona' : 'Available'}</span>
                <span style="font-size: 11px; color: var(--color-text-muted);">Role #${u.id}</span>
              </div>
              <div style="font-weight: 700; font-size: 15px; color: var(--color-text-primary);">${u.name}</div>
              <div style="font-size: 13px; color: var(--color-primary); font-weight: 600; margin: 2px 0 6px;">${u.role}</div>
              <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.4;">
                ${u.roleId === 'network_manager' ? 'Focus: Bandwidth, latency, OSPF & FortiGate interfaces.' :
                  u.roleId === 'security_manager' ? 'Focus: Threat anomalies, IPsec cipher suites & policy logs.' :
                  u.roleId === 'infra_manager' ? 'Focus: High availability, uptime SLA & gateway hardware.' :
                  'Focus: Strategic KPIs, enterprise SLA & monthly reporting.'}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Preferences & Subscriptions -->
    <div class="grid grid-2" style="gap: var(--space-6);">
      <!-- Left: News Interests -->
      <div class="card">
        <div class="card-header">
          <div class="card-title" style="font-size: 15px;">Intelligence Topics & Radar Feeds</div>
          <span class="badge badge-primary">Curated</span>
        </div>
        <p style="font-size: 13px; color: var(--color-text-secondary); margin-bottom: var(--space-4);">
          Topics highlighted on your Executive Cockpit and Global Radar briefing.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;" id="topics-chips">
          ${['Cybersecurity', 'Network Infrastructure', 'Fintech Security', 'Cloud & SD-WAN', 'Banking Regulations', 'Tunisia Telecom', 'AI Operations'].map(tag => `
            <button class="btn btn-secondary btn-sm topic-tag active" style="font-size: 12px; border-radius: var(--radius-full);">
              ${tag} ✓
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Right: Alert Notifications Subscriptions -->
      <div class="card">
        <div class="card-header">
          <div class="card-title" style="font-size: 15px;">Dispatch Channels & Notifications</div>
          <span class="badge badge-healthy">Active</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">Critical CPU & Threshold Triggers</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Instant banner alerts when FortiGate load &gt; 85%</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">VPN Tunnel State Transitions</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Alert on IPsec phase 1 or 2 reconnection events</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 13px;">Daily Executive Intelligence Digest</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Morning summary of network health at 07:00 UTC</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `;

  // Persona switch listeners
  container.querySelectorAll('.persona-card').forEach(card => {
    card.addEventListener('click', () => {
      const uId = Number(card.dataset.userId);
      const newUser = mockUsers.find(u => u.id === uId);
      if (newUser) {
        setState({ currentUser: newUser });
        renderProfile(container);
      }
    });
  });

  // Toggle topic chips
  container.querySelectorAll('.topic-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.classList.toggle('active');
      if (tag.classList.contains('active')) {
        tag.textContent = tag.textContent.replace(' +', '') + ' ✓';
        tag.style.background = 'var(--color-primary-light)';
        tag.style.borderColor = 'var(--color-primary)';
      } else {
        tag.textContent = tag.textContent.replace(' ✓', '') + ' +';
        tag.style.background = 'var(--color-surface)';
        tag.style.borderColor = 'var(--color-border)';
      }
    });
  });

  // Logout listener
  container.querySelector('#btn-profile-logout').addEventListener('click', () => {
    logout();
    navigate('#/login');
  });
}
