// =========================================================
// EXECUTIVE COCKPIT — Main Hub Dashboard
// =========================================================

import { getState } from '../state.js';
import { getRoleConfig } from '../utils/roleConfig.js';
import { mockAlerts } from '../data/mockAlerts.js';
import { mockNews } from '../data/mockNews.js';
import { createKPICard } from '../components/KPICard.js';
import { createAlertCard } from '../components/AlertCard.js';
import { createNewsCard } from '../components/NewsCard.js';
import { createQuickActions } from '../components/QuickActions.js';
import { createAreaChart } from '../charts/areaChart.js';
import { createDoughnutChart } from '../charts/doughnutChart.js';
import { openSlidePanel } from '../components/SlidePanel.js';
import { openModal } from '../components/Modal.js';
import { getGreeting, formatDate } from '../utils/formatters.js';
import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

const API_BASE = 'http://localhost:3000';

export function renderExecutiveCockpit(container) {
  const state = getState();
  const user = state.currentUser || { name: 'Koussay Faidi', role: 'Network Manager', roleId: 'network_manager' };
  const roleCfg = getRoleConfig(user.roleId || 'network_manager');

  const greeting = getGreeting();
  const dateStr = formatDate(new Date());

  container.innerHTML = `
    <!-- Page Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">${greeting}, ${user.name}</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="font-weight: 600; color: var(--color-primary);">
            ${icons.shield}
            <span>${roleCfg.label}</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Attijari Bank • Enterprise Supervision</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span id="header-node-count">Loading Devices...</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2); align-items: center;">
        <button class="btn btn-secondary btn-sm" id="cockpit-export-btn">
          ${icons.download}
          <span>Export Summary</span>
        </button>
        <button class="btn btn-primary btn-sm" id="cockpit-topology-btn">
          ${icons.network}
          <span>Topology View</span>
        </button>
      </div>
    </div>

    <!-- Section 1: Network Pulse (8 KPIs) -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Network Pulse • Real-Time Health & Capacity</span>
        <span class="section-action" id="pulse-inspect-all" style="cursor: pointer;">Live Diagnostics &rarr;</span>
      </div>
      <div class="grid grid-4" id="kpi-grid" style="gap: var(--space-4);"></div>
    </div>

    <!-- Section 2: Telemetry Analytics + Attention Items -->
    <div class="grid grid-2" style="margin-bottom: var(--space-8); gap: var(--space-6);">
      <!-- Left: Telemetry Chart -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-header">
          <div>
            <div class="card-title">Aggregated WAN Throughput — Lifetime</div>
            <div class="card-subtitle">Historical bandwidth across all monitored devices</div>
          </div>
          <span class="badge badge-primary">Mbps</span>
        </div>
        <div style="position: relative; height: 260px; width: 100%;">
          <canvas id="cockpit-telemetry-chart"></canvas>
        </div>
      </div>

      <!-- Right: Traffic / Health Distribution -->
      <div class="card" style="display: flex; flex-direction: column;">
        <div class="card-header">
          <div>
            <div class="card-title">Cluster Traffic Distribution</div>
            <div class="card-subtitle">Throughput proportion by device</div>
          </div>
          <span class="badge badge-info" id="dist-node-count">Loading...</span>
        </div>
        <div style="position: relative; height: 260px; width: 100%;">
          <canvas id="cockpit-distribution-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- Section 3: Attention Required (Alerts) -->
    <div class="section">
      <div class="section-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="section-title">Attention Required • Active Anomalies</span>
          <span class="badge badge-critical" style="font-size: 10px;">${mockAlerts.filter(a => a.severity === 'critical').length} Critical</span>
        </div>
        <span class="section-action" id="view-all-alerts-action" style="cursor: pointer;">Command Center &rarr;</span>
      </div>
      <div class="grid grid-3" id="cockpit-alerts-container" style="gap: var(--space-4);"></div>
    </div>

    <!-- Section 4: Quick Launchpad -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Strategic Launchpad</span>
      </div>
      <div id="cockpit-quick-actions"></div>
    </div>

    <!-- Section 5: World Watch & Industry Radar -->
    <div class="section">
      <div class="section-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="section-title">Global Radar • Cyber & Banking Tech Intelligence</span>
          <span class="badge badge-info">Tunisia & MENA Focus</span>
        </div>
        <span class="section-action" id="view-all-news-action" style="cursor: pointer;">Explore Radar &rarr;</span>
      </div>
      <div class="grid grid-3" id="cockpit-news-grid" style="gap: var(--space-4);"></div>
    </div>
  `;

  // ── Chart instances (need refs to destroy on unmount) ───
  let telemetryChart = null;
  let distChart = null;

  // ── KPI Grid: show skeleton placeholders while loading ──
  const kpiGrid = container.querySelector('#kpi-grid');
  for (let i = 0; i < 8; i++) {
    const skeleton = document.createElement('div');
    skeleton.className = 'kpi-card';
    skeleton.style.cssText = 'animation: pulse 1.5s ease-in-out infinite; opacity: 0.4; min-height: 110px;';
    skeleton.innerHTML = '<div style="background: var(--color-border); border-radius: 6px; height: 12px; width: 60%; margin-bottom: 12px;"></div>' +
      '<div style="background: var(--color-border); border-radius: 6px; height: 28px; width: 40%; margin-bottom: 8px;"></div>' +
      '<div style="background: var(--color-border); border-radius: 6px; height: 10px; width: 30%;"></div>';
    kpiGrid.appendChild(skeleton);
  }

  // ── Fetch KPIs from API ──────────────────────────────────
  fetch(`${API_BASE}/api/kpis`)
    .then(r => r.json())
    .then(({ success, data, error }) => {
      kpiGrid.innerHTML = '';
      if (!success) throw new Error(error);

      // Update header badge
      const deviceKpi = data.find(k => k.id === 'devices');
      const headerCount = container.querySelector('#header-node-count');
      if (headerCount && deviceKpi) {
        headerCount.textContent = `All ${deviceKpi.value} Devices Online`;
      }

      data.forEach(kpi => kpiGrid.appendChild(createKPICard(kpi)));
    })
    .catch(err => {
      kpiGrid.innerHTML = `
        <div class="card" style="grid-column: 1/-1; text-align: center; color: var(--color-danger); padding: var(--space-6);">
          <div style="font-size: 24px; margin-bottom: 8px;">⚠️</div>
          <div style="font-weight: 600; margin-bottom: 4px;">Cannot connect to API backend</div>
          <div style="font-size: 12px; color: var(--color-text-muted);">Make sure the API server is running: <code>cd API && npm start</code></div>
          <div style="font-size: 11px; color: var(--color-text-muted); margin-top: 4px;">${err.message}</div>
        </div>`;
      console.error('[ExecutiveCockpit] /api/kpis error:', err);
    });

  // ── Fetch Telemetry for area chart ───────────────────────
  const canvasTel = container.querySelector('#cockpit-telemetry-chart');
  if (canvasTel) {
    fetch(`${API_BASE}/api/telemetry`)
      .then(r => r.json())
      .then(({ success, data }) => {
        if (!success || !data?.length) throw new Error('No telemetry data');

        // Build X-axis labels: "MM-DD HH:00" for full lifetime view
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
        const deviceMap = {};

        data.forEach(row => {
          if (!deviceMap[row.device_name]) deviceMap[row.device_name] = {};
          // Use date + hour as unique key for X-axis
          const dateShort = (row.date_label || '').slice(5); // "MM-DD"
          const key = `${dateShort} ${String(row.heure).padStart(2,'0')}h`;
          deviceMap[row.device_name][key] = (deviceMap[row.device_name][key] || 0) + parseFloat(row.throughput_mbps || 0);
        });

        // Collect all unique time labels in order
        const allLabels = [...new Set(
          data.map(r => {
            const dateShort = (r.date_label || '').slice(5);
            return `${dateShort} ${String(r.heure).padStart(2,'0')}h`;
          })
        )];

        const datasets = Object.entries(deviceMap).slice(0, 5).map(([name, timeData], i) => ({
          label: name,
          data: allLabels.map(l => parseFloat((timeData[l] || 0).toFixed(2))),
          color: colors[i % colors.length],
        }));

        telemetryChart = createAreaChart(canvasTel, {
          labels: allLabels.length ? allLabels : ['No data'],
          yUnit: ' Mbps',
          datasets: datasets.length ? datasets : [{ label: 'Network', data: [0], color: '#3b82f6' }],
        });

        // Update distribution badge
        const badge = container.querySelector('#dist-node-count');
        if (badge) badge.textContent = `${Object.keys(deviceMap).length} Devices`;
      })
      .catch(() => {
        // Fallback: draw empty chart
        telemetryChart = createAreaChart(canvasTel, {
          labels: ['00:00','06:00','12:00','18:00'],
          yUnit: ' Mbps',
          datasets: [{ label: 'No API data', data: [0,0,0,0], color: '#3b82f6' }],
        });
      });
  }

  // ── Fetch Devices for distribution doughnut chart ────────
  const canvasDist = container.querySelector('#cockpit-distribution-chart');
  if (canvasDist) {
    fetch(`${API_BASE}/api/devices`)
      .then(r => r.json())
      .then(({ success, data }) => {
        if (!success || !data?.length) throw new Error('No device data');
        const colors = ['#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#ef4444', '#06b6d4'];
        const labels = data.slice(0, 7).map(d => d.device_name || d.ip_address);
        const values = data.slice(0, 7).map(d => parseFloat(d.active_sessions || 1));
        const total = values.reduce((a, b) => a + b, 0) || 1;
        const pctLabels = labels.map((l, i) => `${l} (${Math.round(values[i] / total * 100)}%)`);

        distChart = createDoughnutChart(canvasDist, {
          labels: pctLabels,
          data: values,
          colors: colors.slice(0, labels.length),
        });
      })
      .catch(() => {
        distChart = createDoughnutChart(canvasDist, {
          labels: ['No API data'],
          data: [100],
          colors: ['#3b82f6'],
        });
      });
  }

  // Render Alerts (Top 3)
  const alertsContainer = container.querySelector('#cockpit-alerts-container');
  const topAlerts = [...mockAlerts].slice(0, 3);
  topAlerts.forEach(alert => {
    alertsContainer.appendChild(createAlertCard(alert, (selectedAlert) => {
      openSlidePanel({
        title: `${selectedAlert.device} Incident Detail`,
        subtitle: `Severity: ${selectedAlert.severity.toUpperCase()} • Incident #${selectedAlert.id}`,
        contentHTML: `
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div class="card" style="background: var(--color-bg-secondary);">
              <div style="font-weight: 600; font-size: 15px; margin-bottom: 6px;">${selectedAlert.title}</div>
              <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">${selectedAlert.message}</div>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Target Node Telemetry</div>
              <table class="data-table" style="font-size: 12px;">
                <tr><td style="color: var(--color-text-muted);">Device Name</td><td><strong>${selectedAlert.device}</strong></td></tr>
                <tr><td style="color: var(--color-text-muted);">Classification</td><td>${selectedAlert.category}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Detected Time</td><td>${new Date(selectedAlert.time).toLocaleString()}</td></tr>
                <tr><td style="color: var(--color-text-muted);">Supervision Status</td><td><span class="badge badge-warning">Under Review</span></td></tr>
              </table>
            </div>

            <div class="card">
              <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Recommended Mitigation Action</div>
              <p style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 12px;">
                Initiate diagnostic health-check and dump active connection sessions from FortiOS CLI. If CPU exceeds 90%, apply temporary traffic shaping on non-critical VLANs.
              </p>
              <div style="display: flex; gap: 8px;">
                <button class="btn btn-primary btn-sm" id="btn-ack-alert">Acknowledge & Escalate</button>
                <button class="btn btn-secondary btn-sm" id="btn-goto-device">Inspect in Topology</button>
              </div>
            </div>
          </div>
        `,
        onMounted: (drawerBody) => {
          const ackBtn = drawerBody.querySelector('#btn-ack-alert');
          if (ackBtn) {
            ackBtn.addEventListener('click', () => {
              ackBtn.textContent = 'Acknowledged ✓';
              ackBtn.disabled = true;
            });
          }
          const gotoBtn = drawerBody.querySelector('#btn-goto-device');
          if (gotoBtn) {
            gotoBtn.addEventListener('click', () => {
              navigate('#/network');
            });
          }
        }
      });
    }));
  });

  // Render Quick Actions
  const quickActionsEl = container.querySelector('#cockpit-quick-actions');
  quickActionsEl.appendChild(createQuickActions());

  // Render News (Top 6)
  const newsGrid = container.querySelector('#cockpit-news-grid');
  const topNews = mockNews.slice(0, 6);
  topNews.forEach(newsItem => {
    newsGrid.appendChild(createNewsCard(newsItem, (clicked) => {
      openModal({
        title: clicked.title,
        maxWidth: '650px',
        contentHTML: `
          <div style="display: flex; flex-direction: column; gap: var(--space-4);">
            <div style="display: flex; gap: 8px; align-items: center; font-size: 12px; color: var(--color-text-muted);">
              <span class="badge badge-primary">${clicked.category}</span>
              <span>Region: <strong>${clicked.region || 'International'}</strong></span>
              <span>&bull;</span>
              <span>${clicked.date}</span>
            </div>
            <div style="font-size: 14px; line-height: 1.6; color: var(--color-text-secondary);">
              <p style="margin-bottom: 12px; font-weight: 500; color: var(--color-text-primary); font-size: 15px;">${clicked.excerpt}</p>
              <p style="margin-bottom: 12px;">
                This strategic intelligence briefing outlines recent technological developments affecting enterprise financial IT operations.
                Attijari's FortiGate architecture remains shielded by stateful inspection and synchronized IPsec tunnels.
              </p>
              <div class="card" style="background: var(--color-bg-secondary); margin-top: 12px;">
                <div style="font-weight: 600; font-size: 13px; margin-bottom: 4px; color: var(--color-text-primary);">Operational Impact Summary</div>
                <div style="font-size: 12px; color: var(--color-text-secondary);">No direct emergency action required for current Attijari FortiOS versions, but vigilance on WAN endpoints is advised.</div>
              </div>
            </div>
          </div>
        `
      });
    }));
  });

  // Navigation handlers
  container.querySelector('#cockpit-topology-btn').addEventListener('click', () => navigate('#/network'));
  container.querySelector('#view-all-alerts-action').addEventListener('click', () => navigate('#/command'));
  container.querySelector('#view-all-news-action').addEventListener('click', () => navigate('#/radar'));
  container.querySelector('#pulse-inspect-all').addEventListener('click', () => navigate('#/command'));

  const exportBtn = container.querySelector('#cockpit-export-btn');
  exportBtn.addEventListener('click', () => {
    exportBtn.textContent = 'Generating PDF...';
    setTimeout(() => {
      exportBtn.innerHTML = `${icons.checkCircle} <span>Downloaded</span>`;
      setTimeout(() => {
        exportBtn.innerHTML = `${icons.download} <span>Export Summary</span>`;
      }, 2000);
    }, 800);
  });

  // Cleanup charts on route departure
  return () => {
    if (telemetryChart) telemetryChart.destroy();
    if (distChart) distChart.destroy();
  };
}
