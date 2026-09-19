// =========================================================
// LIVE NETWORK TOPOLOGY PAGE — Interactive GNS3 Map
// =========================================================

import { icons } from '../utils/icons.js';
import { createNetworkCanvas } from '../topology/NetworkCanvas.js';
import { openSlidePanel } from '../components/SlidePanel.js';
import { openModal } from '../components/Modal.js';
import { mockInterfaces } from '../data/mockInterfaces.js';
import { mockVPN, mockOSPF } from '../data/mockVPN.js';
import { mockAlerts } from '../data/mockAlerts.js';
import { formatUptime } from '../utils/formatters.js';
import { getStatusBadgeHTML } from '../components/StatusBadge.js';

export function renderLiveNetwork(container) {
  let topologyEngine = null;

  container.innerHTML = `
    <div class="topology-page">
      <!-- Header Controls -->
      <div class="topology-header">
        <div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <h1 class="topbar-title" style="font-size: 18px;">Live Network Topology</h1>
            <span class="badge badge-healthy" style="font-size: 10px;">GNS3 FortiGate Cluster</span>
          </div>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">
            Interactive topology simulation &bull; Click any FortiGate node or link to open deep inspection
          </div>
        </div>

        <div class="topology-controls">
          <button class="btn btn-secondary btn-sm" id="btn-recenter" title="Recenter canvas">
            ${icons.refresh}
            <span>Reset View</span>
          </button>
          <button class="btn btn-primary btn-sm" id="btn-fs-topo" title="Full screen">
            ${icons.maximize}
            <span>Expand</span>
          </button>
        </div>
      </div>

      <!-- Canvas Area -->
      <div class="topology-canvas-wrapper" id="topology-wrapper">
        <canvas id="network-topology-canvas"></canvas>

        <!-- Hover Tooltip -->
        <div class="topology-tooltip" id="topology-tooltip"></div>

        <!-- Legend Overlay -->
        <div class="topology-legend">
          <div class="topology-legend-item">
            <span class="status-dot healthy"></span>
            <span>Healthy (&lt;70% Load)</span>
          </div>
          <div class="topology-legend-item">
            <span class="status-dot warning"></span>
            <span>Elevated (70-85%)</span>
          </div>
          <div class="topology-legend-item">
            <span class="status-dot critical"></span>
            <span>Critical (&gt;85% Load)</span>
          </div>
          <div class="topology-legend-item">
            <span style="display: inline-block; width: 14px; height: 2px; background: #3b82f6; border-bottom: 2px dashed #3b82f6;"></span>
            <span>IPsec VPN Tunnel</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#network-topology-canvas');
  const tooltip = container.querySelector('#topology-tooltip');

  // Handle device click -> SlidePanel with multi-tab inspection
  function handleDeviceClick(device) {
    const devInterfaces = mockInterfaces.filter(i => i.device.toLowerCase() === device.name.toLowerCase());
    const devVPN = mockVPN.filter(v => v.source.toLowerCase() === device.name.toLowerCase() || v.destination.toLowerCase() === device.name.toLowerCase());
    const devOSPF = mockOSPF.filter(o => o.device.toLowerCase() === device.name.toLowerCase());
    const devAlerts = mockAlerts.filter(a => a.deviceId === device.id || a.device.toLowerCase() === device.name.toLowerCase());

    openSlidePanel({
      title: `${device.name} — Node Inspection`,
      subtitle: `${device.model || 'FortiGate Gateway'} • ${device.location} • IP: ${device.ip}`,
      width: '560px',
      contentHTML: `
        <div style="display: flex; flex-direction: column; gap: var(--space-5);">
          <!-- Drawer Navigation Tabs -->
          <div class="tabs" id="drawer-tabs" style="margin-bottom: 0;">
            <div class="tab active" data-target="tab-overview">Overview</div>
            <div class="tab" data-target="tab-interfaces">Interfaces (${devInterfaces.length})</div>
            <div class="tab" data-target="tab-vpn">VPN (${devVPN.length})</div>
            <div class="tab" data-target="tab-ospf">OSPF (${devOSPF.length})</div>
            <div class="tab" data-target="tab-alerts">Alerts (${devAlerts.length})</div>
          </div>

          <!-- Tab Content 1: Overview -->
          <div class="drawer-tab-pane" id="tab-overview" style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <span style="font-weight: 600; font-size: 14px;">Hardware & Health Status</span>
                ${getStatusBadgeHTML(device.status)}
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <span>CPU Utilization</span>
                    <strong style="color: ${device.cpu > 80 ? 'var(--color-critical)' : 'var(--color-text-primary)'};">${device.cpu}%</strong>
                  </div>
                  <div style="height: 6px; border-radius: 3px; background: var(--color-border); overflow: hidden;">
                    <div style="width: ${device.cpu}%; height: 100%; background: ${device.cpu > 80 ? 'var(--color-critical)' : 'var(--color-primary)'};"></div>
                  </div>
                </div>

                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <span>Memory Utilization</span>
                    <strong style="color: ${device.memory > 80 ? 'var(--color-critical)' : 'var(--color-text-primary)'};">${device.memory}%</strong>
                  </div>
                  <div style="height: 6px; border-radius: 3px; background: var(--color-border); overflow: hidden;">
                    <div style="width: ${device.memory}%; height: 100%; background: ${device.memory > 80 ? 'var(--color-warning)' : 'var(--color-primary)'};"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">System Identification</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Management IP</td><td><strong>${device.ip}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Topology Role</td><td>${device.role}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Serial Number</td><td><code>${device.serial || 'FG100F20240001'}</code></td></tr>
                <tr><td style="color: var(--color-text-muted);">Firmware Release</td><td>${device.firmware || 'FortiOS 7.4.3'}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Continuous Uptime</td><td>${formatUptime(device.uptime || 864000)}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Concurrent Sessions</td><td>${(device.sessions || 3200).toLocaleString()} active</td></tr>
              </table>
            </div>

            <div style="display: flex; gap: 8px;">
              <button class="btn btn-primary btn-sm" id="btn-device-reboot" style="flex: 1;">Diagnostic Ping</button>
              <button class="btn btn-secondary btn-sm" id="btn-device-cli" style="flex: 1;">FortiOS WebCLI</button>
            </div>
          </div>

          <!-- Tab Content 2: Interfaces -->
          <div class="drawer-tab-pane" id="tab-interfaces" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Port</th>
                  <th>Alias</th>
                  <th>Oper</th>
                  <th>Speed</th>
                  <th>Traffic In/Out</th>
                </tr>
              </thead>
              <tbody>
                ${devInterfaces.map(i => `
                  <tr>
                    <td><strong>${i.name}</strong></td>
                    <td>${i.alias}</td>
                    <td>${getStatusBadgeHTML(i.status, i.operStatus)}</td>
                    <td>${i.speed}</td>
                    <td style="font-size: 11px;">${i.inTraffic} / ${i.outTraffic}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 3: VPN Tunnels -->
          <div class="drawer-tab-pane" id="tab-vpn" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Tunnel</th>
                  <th>Peer</th>
                  <th>Status</th>
                  <th>Latency</th>
                  <th>Throughput</th>
                </tr>
              </thead>
              <tbody>
                ${devVPN.map(v => `
                  <tr>
                    <td><strong>${v.name}</strong></td>
                    <td>${v.destinationIP}</td>
                    <td>${getStatusBadgeHTML(v.status, v.phase1)}</td>
                    <td>${v.latency} ms</td>
                    <td>${v.inTraffic}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 4: OSPF -->
          <div class="drawer-tab-pane" id="tab-ospf" style="display: none;">
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>Neighbor ID</th>
                  <th>Interface</th>
                  <th>State</th>
                  <th>Dead Timer</th>
                </tr>
              </thead>
              <tbody>
                ${devOSPF.map(o => `
                  <tr>
                    <td><strong>${o.neighborId}</strong></td>
                    <td>${o.interface}</td>
                    <td><span class="badge badge-healthy">${o.state}</span></td>
                    <td>${o.deadTime}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Tab Content 5: Alerts -->
          <div class="drawer-tab-pane" id="tab-alerts" style="display: none;">
            ${devAlerts.length === 0 ? `
              <div style="text-align: center; padding: 24px; color: var(--color-text-muted); font-size: 13px;">
                No active anomalies for this FortiGate.
              </div>
            ` : `
              <div style="display: flex; flex-direction: column; gap: 8px;">
                ${devAlerts.map(a => `
                  <div class="card" style="padding: 10px; border-left: 3px solid var(--color-${a.severity});">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                      <span style="font-weight: 600; font-size: 13px;">${a.title}</span>
                      ${getStatusBadgeHTML(a.severity)}
                    </div>
                    <div style="font-size: 12px; color: var(--color-text-secondary);">${a.message}</div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      `,
      onMounted: (drawerBody) => {
        const tabs = drawerBody.querySelectorAll('#drawer-tabs .tab');
        const panes = drawerBody.querySelectorAll('.drawer-tab-pane');

        tabs.forEach(tab => {
          tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.style.display = 'none');

            tab.classList.add('active');
            const targetId = tab.dataset.target;
            const targetPane = drawerBody.querySelector(`#${targetId}`);
            if (targetPane) targetPane.style.display = 'flex';
          });
        });
      }
    });
  }

  // Handle connection click -> Modal with link diagnostics
  function handleLinkClick(link) {
    openModal({
      title: `${link.label} — Link Telemetry`,
      maxWidth: '600px',
      contentHTML: `
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 13px; color: var(--color-text-muted);">Connection Path</div>
              <div style="font-weight: 700; font-size: 16px;">${link.source.toUpperCase()} &harr; ${link.target.toUpperCase()}</div>
            </div>
            ${getStatusBadgeHTML(link.status)}
          </div>

          <div class="grid grid-3" style="gap: var(--space-3);">
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Latency</div>
              <div style="font-size: 20px; font-weight: 700; color: var(--color-text-primary); margin-top: 4px;">${link.latency}</div>
            </div>
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Packet Loss</div>
              <div style="font-size: 20px; font-weight: 700; color: ${parseFloat(link.loss) > 0 ? 'var(--color-warning)' : 'var(--color-healthy)'}; margin-top: 4px;">${link.loss}</div>
            </div>
            <div class="card" style="text-align: center; padding: var(--space-3);">
              <div style="font-size: 11px; color: var(--color-text-muted); text-transform: uppercase;">Current Load</div>
              <div style="font-size: 20px; font-weight: 700; color: var(--color-text-primary); margin-top: 4px;">${link.throughput}</div>
            </div>
          </div>

          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Crypto & Security Association</div>
            <table class="data-table" style="font-size: 12px;">
              <tr><td style="color: var(--color-text-muted);">Tunnel Architecture</td><td>IPsec Route-based (VTI)</td></tr>
              <tr><td style="color: var(--color-text-muted);">Phase 1 Proposal</td><td>AES256-GCM / SHA256 / DH Group 14 (Established)</td></tr>
              <tr><td style="color: var(--color-text-muted);">Phase 2 Proposal</td><td>ESP AES256-GCM / PFS Enabled (Active SA)</td></tr>
              <tr><td style="color: var(--color-text-muted);">OSPF Adjacency</td><td>Area 0.0.0.0 (Hello: 10s, Dead: 40s) &bull; State: FULL</td></tr>
            </table>
          </div>
        </div>
      `
    });
  }

  // Initialize Canvas
  topologyEngine = createNetworkCanvas(canvas, tooltip, {
    onDeviceClick: handleDeviceClick,
    onLinkClick: handleLinkClick
  });

  // Controls
  container.querySelector('#btn-recenter').addEventListener('click', () => {
    if (topologyEngine) {
      topologyEngine.destroy();
      topologyEngine = createNetworkCanvas(canvas, tooltip, {
        onDeviceClick: handleDeviceClick,
        onLinkClick: handleLinkClick
      });
    }
  });

  container.querySelector('#btn-fs-topo').addEventListener('click', () => {
    const wrap = container.querySelector('#topology-wrapper');
    if (wrap.requestFullscreen) {
      wrap.requestFullscreen();
    }
  });

  return () => {
    if (topologyEngine) topologyEngine.destroy();
  };
}
