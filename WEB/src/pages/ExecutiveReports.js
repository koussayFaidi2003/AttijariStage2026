// =========================================================
// EXECUTIVE REPORTS — Report Catalog & PDF Document Viewer
// =========================================================

import { icons } from '../utils/icons.js';
import { mockReports } from '../data/mockReports.js';
import { openModal } from '../components/Modal.js';
import { getStatusBadgeHTML } from '../components/StatusBadge.js';

export function renderExecutiveReports(container) {
  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Executive Reports</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.fileText}
            <span>Governance & Audit Archive</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Standardized Enterprise Format</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>6 Reports Available</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" id="btn-generate-report">
          ${icons.zap}
          <span>Generate Custom Report</span>
        </button>
      </div>
    </div>

    <!-- Reports Grid -->
    <div class="grid grid-3" style="gap: var(--space-5);" id="reports-grid">
      ${mockReports.map(rep => {
        const iconSvg = icons[rep.icon] || icons.fileText;
        return `
          <div class="report-card" data-report-id="${rep.id}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div class="report-card-icon">
                ${iconSvg}
              </div>
              ${getStatusBadgeHTML(rep.status === 'ready' ? 'healthy' : 'warning', rep.status === 'ready' ? 'Available' : 'Generating')}
            </div>

            <div class="report-card-title">${rep.title}</div>
            <div class="report-card-meta">
              <div>Coverage: <strong>${rep.period}</strong></div>
              <div style="margin-top: 2px;">Generated: ${new Date(rep.generated).toLocaleDateString()} &bull; Type: ${rep.type.toUpperCase()}</div>
            </div>

            <div class="report-card-actions">
              <button class="btn btn-primary btn-sm btn-preview-report" data-id="${rep.id}" style="flex: 1;">
                ${icons.eye}
                <span>View Report</span>
              </button>
              <button class="btn btn-secondary btn-sm btn-download-report" data-id="${rep.id}" title="Download PDF">
                ${icons.download}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  // Function to view report simulation
  function showReportModal(rep) {
    openModal({
      title: `${rep.title} — Executive Document Preview`,
      maxWidth: '720px',
      contentHTML: `
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <!-- PDF Document Header -->
          <div style="border-bottom: 2px solid var(--color-border); padding-bottom: var(--space-4); display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <img src="/logo.png" alt="Logo" style="width: 32px; height: 32px; object-fit: contain;" onerror="this.outerHTML=''" />
              <div>
                <div style="font-weight: 700; font-size: 16px;">ATTIJARI BANK • DIRECTION DES SYSTÈMES D'INFORMATION</div>
                <div style="font-size: 11px; color: var(--color-text-muted);">Ref: ATT-NOC-2026-REP-${rep.id} &bull; Security Level: INTERNAL CONFIDENTIAL</div>
              </div>
            </div>
            <span class="badge badge-primary">${rep.type.toUpperCase()}</span>
          </div>

          <!-- Summary narrative -->
          <div class="card" style="background: var(--color-bg-secondary);">
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Executive Operational Assessment</div>
            <p style="font-size: 13px; color: var(--color-text-secondary); line-height: 1.6;">
              During the period covered (<strong>${rep.period}</strong>), the Attijari FortiGate infrastructure maintained an overall SLA compliance of <strong>99.7%</strong>.
              Core Hub (SiegeFW) and Agency 1 (AG1FW) operated within nominal metrics. Agency 2 (AG2FW) experienced short-term CPU elevated load that was successfully isolated.
            </p>
          </div>

          <!-- Key Metrics Table -->
          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Consolidated Node SLA & Performance</div>
            <table class="data-table" style="font-size: 12px;">
              <thead>
                <tr>
                  <th>FortiGate Node</th>
                  <th>Location</th>
                  <th>Uptime SLA</th>
                  <th>Mean Latency</th>
                  <th>Active Sessions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>SiegeFW (Hub)</strong></td>
                  <td>Siège Central</td>
                  <td><span class="badge badge-healthy">99.98%</span></td>
                  <td>— (Core)</td>
                  <td>12,840</td>
                </tr>
                <tr>
                  <td><strong>AG1FW (Spoke 1)</strong></td>
                  <td>Agence 1</td>
                  <td><span class="badge badge-healthy">99.85%</span></td>
                  <td>8.2 ms</td>
                  <td>4,210</td>
                </tr>
                <tr>
                  <td><strong>AG2FW (Spoke 2)</strong></td>
                  <td>Agence 2</td>
                  <td><span class="badge badge-warning">99.42%</span></td>
                  <td>45.0 ms</td>
                  <td>6,820</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Incident Summary -->
          <div class="card">
            <div class="card-title" style="font-size: 13px; margin-bottom: 8px;">Compliance & Signature Verification</div>
            <div style="font-size: 12px; color: var(--color-text-secondary); line-height: 1.5;">
              &bull; <strong>IPsec Tunnel Encryption:</strong> Verified compliant with AES-256-GCM banking standards.<br/>
              &bull; <strong>OSPF Adjacencies:</strong> Area 0.0.0.0 converged with zero permanent route drops.<br/>
              &bull; <strong>Audit Approval:</strong> Validated by Operations Security & Infrastructure Bureau.
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;">
            <button class="btn btn-primary btn-sm" id="btn-modal-pdf-download">
              ${icons.download}
              <span>Download Signed PDF</span>
            </button>
          </div>
        </div>
      `
    });
  }

  // Button Listeners
  container.querySelectorAll('.btn-preview-report').forEach(btn => {
    btn.addEventListener('click', () => {
      const repId = Number(btn.dataset.id);
      const rep = mockReports.find(r => r.id === repId);
      if (rep) showReportModal(rep);
    });
  });

  container.querySelectorAll('.btn-download-report').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.innerHTML = `${icons.checkCircle}`;
      setTimeout(() => {
        btn.innerHTML = `${icons.download}`;
      }, 1500);
    });
  });

  container.querySelector('#btn-generate-report').addEventListener('click', () => {
    const btn = container.querySelector('#btn-generate-report');
    btn.innerHTML = `<span>Compiling Cluster Audit...</span>`;
    setTimeout(() => {
      btn.innerHTML = `${icons.checkCircle} <span>Report Ready</span>`;
      setTimeout(() => {
        btn.innerHTML = `${icons.zap} <span>Generate Custom Report</span>`;
      }, 2000);
    }, 800);
  });
}
