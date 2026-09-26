// =========================================================
// COMMAND CENTER — Operational Supervision & Telemetry Tables
// Real data from SUPERVISION_RESEAU via API
// =========================================================

import { icons } from '../utils/icons.js';
import { createDataTable } from '../components/DataTable.js';
import { createTimeline } from '../components/Timeline.js';
import { getStatusBadgeHTML } from '../components/StatusBadge.js';
import { openSlidePanel } from '../components/SlidePanel.js';

const API_BASE = 'http://localhost:5000';

// Severity → CSS color mapping
function severityColor(sev) {
  if (!sev) return 'var(--color-text-muted)';
  const s = sev.toLowerCase();
  if (s === 'critical') return 'var(--color-critical)';
  if (s === 'high')     return 'var(--color-critical)';
  if (s === 'warning')  return 'var(--color-warning)';
  if (s === 'info')     return 'var(--color-primary)';
  return 'var(--color-healthy)';
}

// Severity → timeline dot class
function severityDot(sev) {
  if (!sev) return 'info';
  const s = sev.toLowerCase();
  if (s === 'critical' || s === 'high') return 'critical';
  if (s === 'warning') return 'warning';
  return 'info';
}

export function renderCommandCenter(container) {
  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Command Center</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.monitor}
            <span>NOC Supervision Matrix</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Live Data from SUPERVISION_RESEAU</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span id="cc-status-label">Loading...</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-export-telemetry">
          ${icons.download}
          <span>Export Logs</span>
        </button>
        <button class="btn btn-primary btn-sm" id="btn-refresh-command">
          ${icons.refresh}
          <span>Refresh</span>
        </button>
      </div>
    </div>

    <!-- 6 Operational Summary Metric Cards (filled by JS) -->
    <div class="grid grid-6" id="cc-summary-cards" style="margin-bottom: var(--space-8); gap: var(--space-3);">
      ${[...Array(6)].map(() => `
        <div class="card" style="padding: var(--space-4); text-align: center; animation: pulse 1.5s ease-in-out infinite; opacity: 0.4; min-height: 80px;"></div>
      `).join('')}
    </div>

    <!-- Main Content: Interfaces Table -->
    <div style="margin-bottom: var(--space-8);">
      <div class="section-header" style="margin-bottom: var(--space-4);">
        <div>
          <span class="section-title">Network Interface Telemetry</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Real-time throughput, operational statuses & errors</div>
        </div>
        <span class="badge badge-info" id="iface-count-badge">Loading...</span>
      </div>
      
      <!-- Enable vertical scrolling for the table -->
      <div id="interface-table-container" style="max-height: 500px; overflow-y: auto; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);"></div>
    </div>

    <!-- VPN Tunnel Table -->
    <div class="section">
      <div class="section-header">
        <div>
          <span class="section-title">Site-to-Site IPsec VPN Tunnels</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Cross-branch encrypted links from SUPERVISION_RESEAU.DIM_VPN</div>
        </div>
        <span class="badge badge-success" id="vpn-count-badge">Loading...</span>
      </div>
      <div id="vpn-table-container"></div>
    </div>
  `;

  // ── Fetch & render Summary Cards ──────────────────────────
  fetch(`${API_BASE}/api/summary`)
    .then(r => r.json())
    .then(({ success, data }) => {
      const cards = container.querySelector('#cc-summary-cards');
      if (!success || !data) throw new Error('No summary data');

      const statusLabel = container.querySelector('#cc-status-label');
      if (statusLabel) statusLabel.textContent = 'SUPERVISION_RESEAU Connected';

      const critCount = data.critical_events || 0;
      const warnCount = data.warning_events || 0;
      const ifacesUp  = data.interfaces_up || 0;
      const totalIf   = data.total_interfaces || 0;

      cards.innerHTML = `
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Devices</div>
          <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">${data.total_devices}</div>
          <div style="font-size: 11px; color: var(--color-healthy);">All Monitored</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Interfaces</div>
          <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">${totalIf}</div>
          <div style="font-size: 11px; color: ${ifacesUp > 0 ? 'var(--color-healthy)' : 'var(--color-warning)'};">${ifacesUp} Up</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">VPN Tunnels</div>
          <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">${data.total_vpn}</div>
          <div style="font-size: 11px; color: var(--color-healthy);">Phase 1 & 2</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">OSPF Peers</div>
          <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">${data.total_ospf}</div>
          <div style="font-size: 11px; color: var(--color-healthy);">Neighbors</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Routing Prefixes</div>
          <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">${data.total_routes}</div>
          <div style="font-size: 11px; color: var(--color-text-muted);">Active Routes</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Alerts</div>
          <div style="font-size: 24px; font-weight: 700; color: ${critCount > 0 ? 'var(--color-critical)' : 'var(--color-healthy)'}; margin: 4px 0;">${critCount}</div>
          <div style="font-size: 11px; color: ${warnCount > 0 ? 'var(--color-warning)' : 'var(--color-text-muted)'};">${warnCount} Warnings</div>
        </div>
      `;
    })
    .catch(err => {
      console.error('[CommandCenter] /api/summary error:', err);
    });

  // ── Fetch & render Interface Table ────────────────────────
  const ifaceContainer = container.querySelector('#interface-table-container');
  fetch(`${API_BASE}/api/interfaces`)
    .then(r => r.json())
    .then(({ success, data }) => {
      if (!success || !data?.length) throw new Error('No interface data');

      const badge = container.querySelector('#iface-count-badge');
      if (badge) badge.textContent = `${data.length} Interfaces`;

      // Build unique device filter list
      const deviceNames = [...new Set(data.map(d => d.device))];
      const filterOptions = [
        ...deviceNames.map(n => ({ label: n, value: n })),
        { label: 'Critical / Down', value: 'critical' },
        { label: 'Warning', value: 'warning' },
      ];

      const ifaceTable = createDataTable({
        searchPlaceholder: 'Search port, alias, or device...',
        filterOptions,
        columns: [
          { key: 'device', label: 'Device', sortable: true, render: (val) => `<strong>${val}</strong>` },
          { key: 'name', label: 'Port', sortable: true },
          { key: 'alias', label: 'Alias', sortable: true },
          { key: 'status', label: 'Oper Status', sortable: true, render: (val, row) => {
            const isUp = row.operStatus === 'UP';
            const color = isUp ? 'var(--color-healthy)' : 'var(--color-critical)';
            return `<strong style="color: ${color};">${row.operStatus}</strong>`;
          }},
          { key: 'speed', label: 'Speed', sortable: true },
          { key: 'inTraffic', label: 'Inbound', sortable: true },
          { key: 'outTraffic', label: 'Outbound', sortable: true },
          { key: 'inErrors', label: 'Errors / Discards', sortable: true, render: (val, row) => {
            const total = (row.inErrors || 0) + (row.inDiscards || 0);
            return total > 0
              ? `<span style="color: var(--color-warning); font-weight: 600;">${total} pkts</span>`
              : `<span style="color: var(--color-text-muted);">0</span>`;
          }},
        ],
        data,
        onRowClick: (row) => {
          openSlidePanel({
            title: `${row.device} • ${row.name}`,
            subtitle: `Interface Telemetry Details`,
            contentHTML: `
              <div style="display: flex; flex-direction: column; gap: var(--space-4);">
                <div class="card" style="background: var(--color-bg-secondary);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 600;">Port Status</span>
                    ${getStatusBadgeHTML(row.status, row.operStatus)}
                  </div>
                  <div style="font-size: 13px; color: var(--color-text-secondary);">
                    Admin: <strong>${row.adminStatus}</strong> &bull; Oper: <strong>${row.operStatus}</strong> &bull; Speed: <strong>${row.speed}</strong> &bull; MTU: <strong>${row.mtu}</strong>
                  </div>
                </div>
                <div class="card">
                  <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Traffic Rates (Latest Snapshot)</div>
                  <table class="data-table" style="font-size: 12px;">
                    <tr><td style="color: var(--color-text-muted);">Inbound Throughput</td><td><strong>${row.inTraffic}</strong></td></tr>
                    <tr><td style="color: var(--color-text-muted);">Outbound Throughput</td><td><strong>${row.outTraffic}</strong></td></tr>
                    <tr><td style="color: var(--color-text-muted);">RX Errors</td><td>${row.inErrors}</td></tr>
                    <tr><td style="color: var(--color-text-muted);">RX Discards</td><td>${row.inDiscards}</td></tr>
                    <tr><td style="color: var(--color-text-muted);">TX Errors</td><td>${row.txErrors}</td></tr>
                  </table>
                </div>
                <div style="display: flex; gap: 8px;">
                  <button class="btn btn-secondary btn-sm" style="flex: 1;">Clear Counters</button>
                  <button class="btn btn-primary btn-sm" style="flex: 1;">Run Cable Test</button>
                </div>
              </div>
            `
          });
        }
      });
      ifaceContainer.appendChild(ifaceTable);
    })
    .catch(err => {
      ifaceContainer.innerHTML = `<div class="card" style="text-align:center; color: var(--color-danger); padding: var(--space-6);">
        ⚠️ Cannot load interface data<br><small>${err.message}</small>
      </div>`;
    });

  // ── Fetch & render Event Timeline ─────────────────────────
  const timelineContainer = container.querySelector('#timeline-container');
  fetch(`${API_BASE}/api/events`)
    .then(r => r.json())
    .then(({ success, data }) => {
      if (!success || !data?.length) throw new Error('No events');

      const badge = container.querySelector('#event-count-badge');
      if (badge) badge.textContent = `${data.length} Events`;

      // Map API events to the createTimeline format
      const timelineItems = data.map(ev => ({
        id: ev.id,
        title: ev.type || 'Event',
        message: ev.message,
        device: ev.device,
        time: ev.timestamp,
        type: severityDot(ev.severity),
        severity: ev.severity,
      }));

      timelineContainer.innerHTML = '';
      timelineContainer.appendChild(createTimeline(timelineItems));
    })
    .catch(err => {
      timelineContainer.innerHTML = `<div style="text-align:center; padding: 40px; color: var(--color-danger); font-size: 12px;">
        ⚠️ Cannot load events<br>${err.message}
      </div>`;
    });

  // ── Fetch & render VPN Table ──────────────────────────────
  const vpnContainer = container.querySelector('#vpn-table-container');
  fetch(`${API_BASE}/api/vpn`)
    .then(r => r.json())
    .then(({ success, data }) => {
      if (!success || !data?.length) throw new Error('No VPN data');

      const badge = container.querySelector('#vpn-count-badge');
      if (badge) badge.textContent = `${data.length} Tunnels`;

      const vpnTable = createDataTable({
        searchPlaceholder: 'Search tunnel or gateway...',
        columns: [
          { key: 'name', label: 'Phase 1 Tunnel', sortable: true, render: (val) => `<strong>${val}</strong>` },
          { key: 'phase2', label: 'Phase 2', sortable: true },
          { key: 'source', label: 'Local Gateway', sortable: true },
          { key: 'destination', label: 'Remote Peer', sortable: true },
          { key: 'vdom', label: 'VDOM', sortable: true },
          { key: 'status', label: 'Status', sortable: true, render: (val) => getStatusBadgeHTML(val, val === 'healthy' ? 'UP' : 'DEGRADED') },
          { key: 'latency', label: 'Latency (ms)', sortable: true, render: (val) => `<strong>${val} ms</strong>` },
          { key: 'packetLoss', label: 'Loss %', sortable: true, render: (val) => parseFloat(val) > 0 ? `<span style="color: var(--color-warning);">${val}%</span>` : '0%' },
          { key: 'inTraffic', label: 'Inbound', sortable: true },
          { key: 'outTraffic', label: 'Outbound', sortable: true },
          { key: 'encryption', label: 'Cipher Suite', sortable: false, render: (val, row) => `<span style="font-size: 11px; color: var(--color-text-muted);">${val} / ${row.authentication}</span>` },
        ],
        data,
      });
      vpnContainer.appendChild(vpnTable);
    })
    .catch(err => {
      vpnContainer.innerHTML = `<div class="card" style="text-align:center; color: var(--color-danger); padding: var(--space-6);">
        ⚠️ Cannot load VPN data<br><small>${err.message}</small>
      </div>`;
    });

  // ── Refresh button ────────────────────────────────────────
  const pollBtn = container.querySelector('#btn-refresh-command');
  pollBtn.addEventListener('click', () => {
    pollBtn.innerHTML = `<span>Refreshing...</span>`;
    // Re-render the whole page
    setTimeout(() => renderCommandCenter(container), 300);
  });
}
