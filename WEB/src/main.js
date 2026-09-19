// =========================================================
// MAIN ENTRY POINT — Network Intelligence & Decision Portal
// =========================================================

import './styles/index.css';

import { initTheme } from './theme.js';
import { registerRoute, registerLayout, initRouter } from './router.js';
import { renderLayout } from './components/Layout.js';

// Import Pages
import { renderLogin } from './pages/Login.js';
import { renderExecutiveCockpit } from './pages/ExecutiveCockpit.js';
import { renderDecisionCenter } from './pages/DecisionCenter.js';
import { renderAnalyticsLab } from './pages/AnalyticsLab.js';
import { renderLiveNetwork } from './pages/LiveNetwork.js';
import { renderCommandCenter } from './pages/CommandCenter.js';
import { renderGlobalRadar } from './pages/GlobalRadar.js';
import { renderExecutiveReports } from './pages/ExecutiveReports.js';
import { renderProfile } from './pages/Profile.js';
import { renderSettings } from './pages/Settings.js';

// Initialize Theme (dark/light)
initTheme();

// Register Main Application Layout
registerLayout(renderLayout);

// Register Routes
registerRoute('#/login', renderLogin);
registerRoute('#/cockpit', renderExecutiveCockpit);
registerRoute('#/decision', renderDecisionCenter);
registerRoute('#/analytics', renderAnalyticsLab);
registerRoute('#/network', renderLiveNetwork);
registerRoute('#/command', renderCommandCenter);
registerRoute('#/radar', renderGlobalRadar);
registerRoute('#/reports', renderExecutiveReports);
registerRoute('#/profile', renderProfile);
registerRoute('#/settings', renderSettings);

// Start Router
document.addEventListener('DOMContentLoaded', () => {
  initRouter();
});

// If DOM is already loaded
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initRouter();
}
