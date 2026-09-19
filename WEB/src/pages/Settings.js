// =========================================================
// SETTINGS PAGE — Portal Configuration & Integration Setup
// =========================================================

import { icons } from '../utils/icons.js';
import { getTheme, setTheme } from '../theme.js';

export function renderSettings(container) {
  const currentTheme = getTheme();

  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Portal Settings</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.settings}
            <span>System Preferences & Architecture Links</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Configuration v1.4</span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2);">
        <button class="btn btn-primary btn-sm" id="btn-save-settings">
          ${icons.checkCircle}
          <span>Save Changes</span>
        </button>
      </div>
    </div>

    <!-- Settings Sections Grid -->
    <div style="display: flex; flex-direction: column; gap: var(--space-6); max-width: 900px;">
      <!-- Section 1: Appearance & UI -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Appearance & Display Modes</div>
            <div class="card-subtitle">Choose interface theme, accent styling and canvas dynamics</div>
          </div>
          <span class="badge badge-primary">UI Tokens</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-5);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Interface Theme</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Dark mode reduces eye strain in NOC environments; light mode suitable for daytime reports.</div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-sm ${currentTheme === 'dark' ? 'btn-primary' : 'btn-secondary'}" id="theme-btn-dark">
                ${icons.moon}
                <span>Dark Theme</span>
              </button>
              <button class="btn btn-sm ${currentTheme === 'light' ? 'btn-primary' : 'btn-secondary'}" id="theme-btn-light">
                ${icons.sun}
                <span>Light Theme</span>
              </button>
            </div>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: var(--space-4);">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Animated Topology Flow Particles</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Display real-time packet movement animations along network topology links.</div>
            </div>
            <label class="toggle">
              <input type="checkbox" checked id="toggle-particles" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- Section 2: Supervision Thresholds -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Supervision & Anomaly Thresholds</div>
            <div class="card-subtitle">Values triggering warning and critical state escalations across FortiGates</div>
          </div>
          <span class="badge badge-warning">NOC Rules</span>
        </div>

        <div class="grid grid-3" style="gap: var(--space-4);">
          <div class="form-group">
            <label class="form-label" for="thresh-cpu">CPU Alert Threshold (%)</label>
            <input type="number" class="form-input" id="thresh-cpu" value="85" min="50" max="95" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Trigger critical alert when exceeded</div>
          </div>

          <div class="form-group">
            <label class="form-label" for="thresh-mem">Memory Threshold (%)</label>
            <input type="number" class="form-input" id="thresh-mem" value="80" min="50" max="95" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Flag memory pool saturation</div>
          </div>

          <div class="form-group">
            <label class="form-label" for="thresh-lat">VPN Latency SLA (ms)</label>
            <input type="number" class="form-input" id="thresh-lat" value="40" min="10" max="150" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Max permissible tunnel latency</div>
          </div>
        </div>
      </div>

      <!-- Section 3: Integration Bridge Preparation (SQL Server & Power BI) -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Backend & SQL Server Bridge Preparation</div>
            <div class="card-subtitle">Ready for future database and Power BI connectivity configuration</div>
          </div>
          <span class="badge badge-info">Future Integrations</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div class="form-group">
            <label class="form-label" for="sql-conn-str">SQL Server Connection String (SSMS / Azure SQL)</label>
            <input type="text" class="form-input" id="sql-conn-str" value="Server=tcp:sql-attijari-noc.database.windows.net,1433;Database=FortiGateSupervision;User ID=attijari_admin;" />
            <div style="font-size: 11px; color: var(--color-text-muted);">Direct connection string used by your backend ingestion script</div>
          </div>

          <div class="grid grid-2" style="gap: var(--space-4);">
            <div class="form-group">
              <label class="form-label" for="pbi-workspace-id">Power BI Workspace GUID</label>
              <input type="text" class="form-input" id="pbi-workspace-id" value="4a2e89d1-872f-4881-bc44-0192ea129841" />
            </div>
            <div class="form-group">
              <label class="form-label" for="pbi-report-id">Power BI Report ID</label>
              <input type="text" class="form-input" id="pbi-report-id" value="7e12f0a9-22cb-4091-a678-4395ef892301" />
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--color-border); padding-top: var(--space-4); margin-top: var(--space-2);">
            <div style="font-size: 12px; color: var(--color-text-secondary);">
              Frontend is completely standalone with mock data. Testing ping validates schema readiness.
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-test-db-connection">
              ${icons.zap}
              <span>Test Connection Bridge</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Theme buttons
  const darkBtn = container.querySelector('#theme-btn-dark');
  const lightBtn = container.querySelector('#theme-btn-light');

  darkBtn.addEventListener('click', () => {
    setTheme('dark');
    renderSettings(container);
  });

  lightBtn.addEventListener('click', () => {
    setTheme('light');
    renderSettings(container);
  });

  // Test DB connection button
  const testBtn = container.querySelector('#btn-test-db-connection');
  testBtn.addEventListener('click', () => {
    testBtn.innerHTML = `<span>Validating SQL handshake...</span>`;
    setTimeout(() => {
      testBtn.innerHTML = `${icons.checkCircle} <span style="color: var(--color-healthy);">Schema Bridge Validated (Mock 200 OK)</span>`;
      setTimeout(() => {
        testBtn.innerHTML = `${icons.zap} <span>Test Connection Bridge</span>`;
      }, 2500);
    }, 700);
  });

  // Save changes button
  const saveBtn = container.querySelector('#btn-save-settings');
  saveBtn.addEventListener('click', () => {
    saveBtn.innerHTML = `<span>Saving...</span>`;
    setTimeout(() => {
      saveBtn.innerHTML = `${icons.checkCircle} <span>Settings Saved</span>`;
      setTimeout(() => {
        saveBtn.innerHTML = `${icons.checkCircle} <span>Save Changes</span>`;
      }, 1500);
    }, 400);
  });
}
