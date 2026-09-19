// =========================================================
// COMMAND CENTER — Operational Supervision & Telemetry Tables
// =========================================================

import { icons } from '../utils/icons.js';
import { mockInterfaces } from '../data/mockInterfaces.js';
import { mockVPN } from '../data/mockVPN.js';
import { mockTimeline } from '../data/mockReports.js';
import { createDataTable } from '../components/DataTable.js';
import { createTimeline } from '../components/Timeline.js';
import { getStatusBadgeHTML } from '../components/StatusBadge.js';
import { openSlidePanel } from '../components/SlidePanel.js';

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
          <span class="page-header-tag">Live Polling Every 30s</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>SNMP / FortiOS Agent Connected</span>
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
          <span>Poll Now</span>
        </button>
      </div>
    </div>

    <!-- 6 Operational Summary Metric Cards -->
    <div class="grid grid-6" style="margin-bottom: var(--space-8); gap: var(--space-3);">
      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Gateways</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">3 / 3</div>
        <div style="font-size: 11px; color: var(--color-healthy);">100% Online</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Interfaces</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">26</div>
        <div style="font-size: 11px; color: var(--color-warning);">23 Up &bull; 3 Warn/Down</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">VPN Tunnels</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">4 / 4</div>
        <div style="font-size: 11px; color: var(--color-healthy);">Phase 1 & 2 Up</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">OSPF Peers</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">4</div>
        <div style="font-size: 11px; color: var(--color-healthy);">All FULL State</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Routing Table</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-text-primary); margin: 4px 0;">18</div>
        <div style="font-size: 11px; color: var(--color-text-muted);">Active Prefixes</div>
      </div>

      <div class="card" style="padding: var(--space-4); text-align: center;">
        <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted); font-weight: 600;">Alerts</div>
        <div style="font-size: 24px; font-weight: 700; color: var(--color-critical); margin: 4px 0;">2</div>
        <div style="font-size: 11px; color: var(--color-critical);">Critical items</div>
      </div>
    </div>

    <!-- Main Content Area: Interfaces + Timeline -->
    <div style="display: grid; grid-template-columns: 1fr 340px; gap: var(--space-6); margin-bottom: var(--space-8);">
      <!-- Left: Interface Supervision Table -->
      <div style="display: flex; flex-direction: column; gap: var(--space-4);">
        <div class="section-header" style="margin-bottom: 0;">
          <div>
            <span class="section-title">Network Interface Telemetry</span>
            <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Real-time throughput, operational statuses & errors</div>
          </div>
        </div>

        <div id="interface-table-container"></div>
      </div>

      <!-- Right: Live Event Timeline -->
      <div class="card" style="display: flex; flex-direction: column; height: 100%;">
        <div class="card-header">
          <div class="card-title" style="font-size: 14px;">Incident & Event Timeline</div>
          <span class="badge badge-primary">24h Log</span>
        </div>
        <div style="overflow-y: auto; max-height: 520px; padding-right: 8px;" id="timeline-container"></div>
      </div>
    </div>

    <!-- Lower Section: VPN Tunnel Telemetry Table -->
    <div class="section">
      <div class="section-header">
        <div>
          <span class="section-title">Site-to-Site IPsec VPN Tunnels</span>
          <div style="font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">Cross-branch encrypted links between Hub and Spoke firewalls</div>
        </div>
      </div>

      <div id="vpn-table-container"></div>
    </div>
  `;

  // Render Interface DataTable
  const ifaceContainer = container.querySelector('#interface-table-container');
  const ifaceTable = createDataTable({
    searchPlaceholder: 'Search port, alias, or device...',
    filterOptions: [
      { label: 'SiegeFW (Hub)', value: 'SiegeFW' },
      { label: 'AG1FW (Branch 1)', value: 'AG1FW' },
      { label: 'AG2FW (Branch 2)', value: 'AG2FW' },
      { label: 'Critical / Down', value: 'critical' },
      { label: 'Warning', value: 'warning' },
    ],
    columns: [
      { key: 'device', label: 'Device', sortable: true, render: (val) => `<strong>${val}</strong>` },
      { key: 'name', label: 'Port', sortable: true },
      { key: 'alias', label: 'Alias', sortable: true },
      { key: 'status', label: 'Oper Status', sortable: true, render: (val, row) => getStatusBadgeHTML(val, row.operStatus) },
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
    data: mockInterfaces,
    onRowClick: (row) => {
      openSlidePanel({
        title: `${row.device} • ${row.name} (${row.alias})`,
        subtitle: `Interface Telemetry Details`,
        contentHTML: `
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="font-weight: 600;">Port Status</span>
                ${getStatusBadgeHTML(row.status, row.operStatus)}
              </div>
              <div style="font-size: 13px; color: var(--color-text-secondary);">
                Admin Status: <strong>${row.adminStatus}</strong> &bull; Oper Status: <strong>${row.operStatus}</strong> &bull; Link Speed: <strong>${row.speed}</strong>
              </div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Traffic Rates</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Inbound Throughput</td><td><strong>${row.inTraffic}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Outbound Throughput</td><td><strong>${row.outTraffic}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">CRC / Input Errors</td><td>${row.inErrors}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Packet Discards</td><td>${row.inDiscards}</td></tr>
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

  // Render Event Timeline
  const timelineContainer = container.querySelector('#timeline-container');
  timelineContainer.appendChild(createTimeline(mockTimeline));

  // Render VPN DataTable
  const vpnContainer = container.querySelector('#vpn-table-container');
  const vpnTable = createDataTable({
    searchPlaceholder: 'Search tunnel or gateway...',
    columns: [
      { key: 'name', label: 'Tunnel ID', sortable: true, render: (val) => `<strong>${val}</strong>` },
      { key: 'source', label: 'Local Gateway', sortable: true },
      { key: 'destination', label: 'Remote Peer', sortable: true },
      { key: 'status', label: 'Tunnel Status', sortable: true, render: (val) => getStatusBadgeHTML(val, val === 'healthy' ? 'UP' : 'DEGRADED') },
      { key: 'latency', label: 'Latency', sortable: true, render: (val) => `<strong>${val} ms</strong>` },
      { key: 'packetLoss', label: 'Loss %', sortable: true, render: (val) => val > 0 ? `<span style="color: var(--color-warning);">${val}%</span>` : '0%' },
      { key: 'inTraffic', label: 'Inbound Rate', sortable: true },
      { key: 'outTraffic', label: 'Outbound Rate', sortable: true },
      { key: 'encryption', label: 'Cipher Suite', sortable: false, render: (val, row) => `<span style="font-size: 11px; color: var(--color-text-muted);">${val} / ${row.authentication}</span>` },
    ],
    data: mockVPN,
  });
  vpnContainer.appendChild(vpnTable);

  // Poll Now button
  const pollBtn = container.querySelector('#btn-refresh-command');
  pollBtn.addEventListener('click', () => {
    pollBtn.innerHTML = `<span>Polling SNMP MIBs...</span>`;
    setTimeout(() => {
      pollBtn.innerHTML = `${icons.checkCircle} <span>Telemetry Fresh</span>`;
      setTimeout(() => {
        pollBtn.innerHTML = `${icons.refresh} <span>Poll Now</span>`;
      }, 1500);
    }, 600);
  });
}
