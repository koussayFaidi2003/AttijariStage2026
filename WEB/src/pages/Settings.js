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
              <input type="checkbox" ${localStorage.getItem('showParticles') !== 'false' ? 'checked' : ''} id="toggle-particles" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- Section 2: Accessibility -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Accessibility & Comfort</div>
            <div class="card-subtitle">Adjust the portal's visibility to suit your needs</div>
          </div>
          <span class="badge badge-info">Accessibility</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-5);">
          <!-- High Contrast -->
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 600; font-size: 14px;">High Contrast Mode</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Increase contrast ratio for better readability of text and charts.</div>
            </div>
            <label class="toggle">
              <input type="checkbox" id="toggle-high-contrast" ${localStorage.getItem('highContrast') === 'true' ? 'checked' : ''} />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <!-- Text Size -->
          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--color-border); padding-top: var(--space-4);">
            <div>
              <div style="font-weight: 600; font-size: 14px;">Text Size</div>
              <div style="font-size: 12px; color: var(--color-text-muted);">Adjust the global font size of the application.</div>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-sm ${localStorage.getItem('textSize') === 'small' ? 'btn-primary' : 'btn-secondary'}" id="btn-text-decrease">A- (Smaller)</button>
              <button class="btn btn-sm ${!localStorage.getItem('textSize') || localStorage.getItem('textSize') === 'default' ? 'btn-primary' : 'btn-secondary'}" id="btn-text-default">Default</button>
              <button class="btn btn-sm ${localStorage.getItem('textSize') === 'large' ? 'btn-primary' : 'btn-secondary'}" id="btn-text-increase">A+ (Larger)</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 3: Keyboard Shortcuts -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Keyboard Shortcuts</div>
            <div class="card-subtitle">Global shortcuts for fast navigation</div>
          </div>
          <span class="badge badge-primary">Navigation</span>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-3);">
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Executive Cockpit</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + H</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Decision Center</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + D</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Analytics Lab</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + B</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Live Network</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + L</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Command Center</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + C</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Profile</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + P</kbd>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px;">
            <span style="font-size: 13px; font-weight: 500;">Settings</span>
            <kbd style="background: var(--color-bg-elevated); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--color-border); font-size: 11px; font-family: monospace; font-weight: bold;">Ctrl + S</kbd>
          </div>
        </div>
      </div>

      <!-- Section 4: Integration Bridge Preparation (SQL Server & Power BI) -->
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
            <input type="text" class="form-input" id="sql-conn-str" value="Server=localhost,1433;Database=SUPERVISION_RESEAU;User ID=user_talend;" />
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

  // Accessibility High Contrast
  const hcToggle = container.querySelector('#toggle-high-contrast');
  hcToggle.addEventListener('change', (e) => {
    localStorage.setItem('highContrast', e.target.checked);
    document.documentElement.setAttribute('data-high-contrast', e.target.checked);
  });

  // Particles
  const toggleParticles = container.querySelector('#toggle-particles');
  if (toggleParticles) {
    toggleParticles.addEventListener('change', (e) => {
      localStorage.setItem('showParticles', e.target.checked);
    });
  }

  // Test Connection Bridge
  const btnTestDb = container.querySelector('#btn-test-db-connection');
  if (btnTestDb) {
    btnTestDb.addEventListener('click', async () => {
      const originalText = btnTestDb.innerHTML;
      btnTestDb.innerHTML = `<span style="width: 14px; height: 14px; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; display: inline-block; animation: spin 1s linear infinite;"></span> <span>Testing...</span>`;
      btnTestDb.disabled = true;
      
      try {
        const response = await fetch('http://localhost:5000/api/test-db');
        const data = await response.json();
        
        if (data.success) {
          btnTestDb.innerHTML = `${icons.checkCircle} <span>Connection Success</span>`;
          btnTestDb.classList.remove('btn-secondary');
          btnTestDb.classList.add('btn-primary');
        } else {
          throw new Error(data.error || 'Connection failed');
        }
      } catch (err) {
        btnTestDb.innerHTML = `<span>❌ Failed: ${err.message}</span>`;
        btnTestDb.classList.remove('btn-secondary');
        btnTestDb.style.backgroundColor = 'var(--color-danger)';
        btnTestDb.style.borderColor = 'var(--color-danger)';
      }
      
      setTimeout(() => {
        btnTestDb.innerHTML = originalText;
        btnTestDb.disabled = false;
        btnTestDb.classList.add('btn-secondary');
        btnTestDb.classList.remove('btn-primary');
        btnTestDb.style.backgroundColor = '';
        btnTestDb.style.borderColor = '';
      }, 4000);
    });
  }

  // Save changes
  const btnSave = container.querySelector('#btn-save-settings');
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const originalText = btnSave.innerHTML;
      btnSave.innerHTML = `${icons.checkCircle} <span>Saved!</span>`;
      setTimeout(() => {
        btnSave.innerHTML = originalText;
      }, 2000);
    });
  }

  // Text Size
  const btnDec = container.querySelector('#btn-text-decrease');
  const btnDef = container.querySelector('#btn-text-default');
  const btnInc = container.querySelector('#btn-text-increase');

  const setTextSize = (size) => {
    localStorage.setItem('textSize', size);
    document.documentElement.setAttribute('data-text-size', size);
    renderSettings(container);
  };

  btnDec.addEventListener('click', () => setTextSize('small'));
  btnDef.addEventListener('click', () => setTextSize('default'));
  btnInc.addEventListener('click', () => setTextSize('large'));

}
