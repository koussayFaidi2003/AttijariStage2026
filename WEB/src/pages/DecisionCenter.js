// =========================================================
// DECISION CENTER — Intelligence, Signals & Mitigations
// =========================================================

import { icons } from '../utils/icons.js';
import { getStatusBadgeHTML } from '../components/StatusBadge.js';
import { openSlidePanel } from '../components/SlidePanel.js';
import { navigate } from '../router.js';

export function renderDecisionCenter(container) {
  const signals = [
    {
      id: 'SIG-101',
      device: 'AG2FW',
      severity: 'critical',
      title: 'Persistent High CPU & Session Congestion',
      impact: 'High',
      confidence: '96%',
      rootCause: 'Abrupt influx of concurrent SSL-VPN handshakes and unthrottled video streaming on Wi-Fi VLAN.',
      timestamp: '12 min ago'
    },
    {
      id: 'SIG-102',
      device: 'AG1FW',
      severity: 'warning',
      title: 'Interface port3 Cyclic Packet Drop',
      impact: 'Medium',
      confidence: '89%',
      rootCause: 'Duplex mismatch or physical cable impedance deviation on local uplink switch.',
      timestamp: '25 min ago'
    },
    {
      id: 'SIG-103',
      device: 'SiegeFW',
      severity: 'info',
      title: 'OSPF Adjacency Flap Stabilization',
      impact: 'Low',
      confidence: '98%',
      rootCause: 'Normal re-convergence observed after automated link heartbeat poll interval tune.',
      timestamp: '1 hour ago'
    }
  ];

  const recommendations = [
    {
      id: 'REC-01',
      title: 'Enforce Traffic Shaping on Branch 2 Wi-Fi VLAN',
      category: 'Bandwidth Optimization',
      riskScore: '-35% CPU Load',
      impact: 'Branch 2 Operations',
      playbook: 'Limit non-essential streaming to 5Mbps per client to immediately recover FortiGate CPU headroom.',
      status: 'pending'
    },
    {
      id: 'REC-02',
      title: 'Trigger Auto-Failover to Secondary IPsec WAN Link',
      category: 'Resilience',
      riskScore: '-28ms Latency',
      impact: 'Inter-site Banking Sync',
      playbook: 'Reroute critical banking transactions through secondary backup tunnel while port3 is inspected.',
      status: 'pending'
    },
    {
      id: 'REC-03',
      title: 'Schedule FortiOS Security Patch Deployment',
      category: 'Security Hygiene',
      riskScore: '+12 Security Score',
      impact: 'Cluster-wide',
      playbook: 'Apply FortiOS 7.4.4 firmware update during the upcoming Sunday maintenance window (02:00 UTC).',
      status: 'scheduled'
    }
  ];

  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Decision Intelligence Center</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.brain}
            <span>Correlated Decision Support</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Automated Root Cause Diagnostics</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Cluster Convergence: 100%</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-secondary btn-sm" id="btn-refresh-signals">
          ${icons.refresh}
          <span>Re-evaluate Signals</span>
        </button>
        <button class="btn btn-primary btn-sm" id="btn-goto-cockpit">
          ${icons.gauge}
          <span>Back to Cockpit</span>
        </button>
      </div>
    </div>

    <!-- Executive Situation Overview -->
    <div class="card" style="margin-bottom: var(--space-8); background: linear-gradient(135deg, rgba(30,38,66,0.9) 0%, rgba(17,24,39,0.95) 100%); border-left: 4px solid var(--color-warning);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
        <div style="flex: 1; min-width: 280px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span class="badge badge-warning">Current Operational Posture: Moderate Caution</span>
            <span style="font-size: 12px; color: var(--color-text-muted);">Evaluation as of: Just now</span>
          </div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 8px; color: var(--color-text-primary);">
            Branch 2 (AG2FW) Load Exceeding Baseline Thresholds While Core Hub Remains Stable
          </h2>
          <p style="font-size: 14px; color: var(--color-text-secondary); line-height: 1.6; max-width: 860px;">
            Telemetry aggregation indicates high load concentration on AG2FW (Branch 2) driven by concurrent user sessions.
            Hub FortiGate (SiegeFW) is operating smoothly with 42% CPU and zero route flaps. Rebalancing recommendations below will restore normal operations.
          </p>
        </div>

        <div style="display: flex; gap: var(--space-4); background: rgba(0,0,0,0.25); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-warning);">3</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">Signals</div>
          </div>
          <div style="width: 1px; background: var(--color-border);"></div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-primary);">2</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">Actions Pending</div>
          </div>
          <div style="width: 1px; background: var(--color-border);"></div>
          <div style="text-align: center;">
            <div style="font-size: 24px; font-weight: 700; color: var(--color-healthy);">99.7%</div>
            <div style="font-size: 11px; text-transform: uppercase; color: var(--color-text-muted);">SLA Met</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Key Signals Section -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Telemetry Signals & Root Causes</span>
        <span style="font-size: 12px; color: var(--color-text-muted);">Sorted by Impact</span>
      </div>
      <div class="grid grid-3" id="signals-grid" style="gap: var(--space-4);">
        ${signals.map(s => `
          <div class="card interactive signal-item" data-sig-id="${s.id}" style="border-left: 4px solid var(--color-${s.severity}); cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-weight: 700; font-size: 14px; color: var(--color-text-primary);">${s.device} &bull; ${s.id}</span>
              ${getStatusBadgeHTML(s.severity)}
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 6px; color: var(--color-text-primary);">${s.title}</div>
            <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.4; margin-bottom: 12px;">
              ${s.rootCause}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--color-text-muted); border-top: 1px solid var(--color-border); padding-top: 8px;">
              <span>Confidence: <strong>${s.confidence}</strong></span>
              <span>${s.timestamp}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Impact Flow Analysis -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Cascade & Impact Analysis Flow</span>
      </div>
      <div class="card" style="padding: var(--space-6);">
        <div style="display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: var(--space-4); align-items: center;">
          <!-- Node 1: Origin -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-critical" style="font-size: 10px;">Primary Event</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">AG2FW</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">CPU 88% Spike</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">4,200 active sessions concurrent on branch gateway.</div>
          </div>

          <!-- Arrow -->
          <div style="color: var(--color-primary); font-size: 20px; text-align: center;">&rarr;</div>

          <!-- Node 2: Intermediate Impact -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-warning" style="font-size: 10px;">Degradation</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">VPN & Wi-Fi</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Latency Inflation (+33ms)</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">IPsec tunnel packet queue delays and slower portal logins.</div>
          </div>

          <!-- Arrow -->
          <div style="color: var(--color-primary); font-size: 20px; text-align: center;">&rarr;</div>

          <!-- Node 3: Business Boundary -->
          <div style="background: var(--color-bg-secondary); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4);">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
              <span class="badge badge-healthy" style="font-size: 10px;">Containment</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">Core Banking</span>
            </div>
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Zero Hub Contamination</div>
            <div style="font-size: 12px; color: var(--color-text-secondary);">SiegeFW and AG1FW remain isolated from congestion.</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recommendations / Action Items -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Recommended Playbooks & Mitigations</span>
        <span style="font-size: 12px; color: var(--color-text-muted);">Automated verification ready</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: var(--space-4);" id="recommendations-container">
        ${recommendations.map(r => `
          <div class="card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: var(--space-4);">
            <div style="flex: 1; min-width: 280px;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span style="font-weight: 700; font-size: 15px; color: var(--color-text-primary);">${r.title}</span>
                <span class="badge badge-primary">${r.category}</span>
                <span class="badge badge-healthy">${r.riskScore}</span>
              </div>
              <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5; margin-top: 4px;">
                ${r.playbook}
              </p>
            </div>
            <div style="display: flex; align-items: center; gap: var(--space-3);">
              <button class="btn btn-primary btn-sm action-btn" data-rec-id="${r.id}">
                ${icons.zap}
                <span>Execute Playbook</span>
              </button>
              <button class="btn btn-secondary btn-sm action-details-btn" data-rec-id="${r.id}">
                <span>View Details</span>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Action listeners
  container.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.innerHTML = `<span>Applying configuration...</span>`;
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = `${icons.checkCircle} <span>Playbook Applied</span>`;
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-secondary');
      }, 700);
    });
  });

  container.querySelectorAll('.signal-item').forEach(card => {
    card.addEventListener('click', () => {
      const sigId = card.dataset.sigId;
      const sig = signals.find(s => s.id === sigId);
      if (sig) {
        openSlidePanel({
          title: `${sig.device} — Signal Analysis`,
          subtitle: `Telemetry Code ${sig.id}`,
          contentHTML: `
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div class="card" style="background: var(--color-bg-secondary);">
                <div style="font-weight: 600; font-size: 15px; margin-bottom: 6px;">${sig.title}</div>
                <div style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.5;">${sig.rootCause}</div>
              </div>
              <div class="card">
                <div class="card-title" style="font-size: 14px; margin-bottom: 8px;">Automated Confidence Matrix</div>
                <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.5;">
                  Confidence Score: <strong>${sig.confidence}</strong><br/>
                  Telemetry Model: Deep Session Correlation (FortiOS 7.4)<br/>
                  Verified by: Central SiegeFW telemetry sync.
                </div>
              </div>
            </div>
          `
        });
      }
    });
  });

  container.querySelector('#btn-goto-cockpit').addEventListener('click', () => navigate('#/cockpit'));
  container.querySelector('#btn-refresh-signals').addEventListener('click', () => {
    const refreshBtn = container.querySelector('#btn-refresh-signals');
    refreshBtn.innerHTML = `<span>Recalculating...</span>`;
    setTimeout(() => {
      refreshBtn.innerHTML = `${icons.checkCircle} <span>Updated</span>`;
      setTimeout(() => {
        refreshBtn.innerHTML = `${icons.refresh} <span>Re-evaluate Signals</span>`;
      }, 1500);
    }, 600);
  });
}
