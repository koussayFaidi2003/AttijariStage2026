// =========================================================
// MAIN ENTRY POINT — Network Intelligence & Decision Portal
// =========================================================

import './styles/index.css';
import './styles/hand-control.css';

import { initTheme } from './theme.js';
import { registerRoute, registerLayout, initRouter } from './router.js';
import { renderLayout } from './components/Layout.js';
import { HandControl } from './hand-control.js';

// Import Pages
import { renderLogin } from './pages/Login.js';
import { renderExecutiveCockpit } from './pages/ExecutiveCockpit.js';
import { renderDecisionCenter } from './pages/DecisionCenter.js';
import { renderAnalyticsLab } from './pages/AnalyticsLab.js';
import { renderLiveNetwork } from './pages/LiveNetwork.js';
import { renderCommandCenter } from './pages/CommandCenter.js';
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
registerRoute('#/profile', renderProfile);
registerRoute('#/settings', renderSettings);

// Start Router
document.addEventListener('DOMContentLoaded', () => {
  initRouter();
  HandControl.init();
  setupKeyboardShortcuts();
});

// If DOM is already loaded
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initRouter();
  setupKeyboardShortcuts();
}

// =========================================================
// KEYBOARD SHORTCUTS
// =========================================================
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ignore si l'utilisateur est dans un champ de saisie
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (activeTag === 'input' || activeTag === 'textarea' || document.activeElement.isContentEditable) {
      return;
    }

    if (e.ctrlKey) {
      let hash = null;
      switch (e.key.toLowerCase()) {
        case 's': hash = '#/settings'; break;
        case 'p': hash = '#/profile'; break;
        case 'h': hash = '#/cockpit'; break;
        case 'd': hash = '#/decision'; break;
        case 'b': hash = '#/analytics'; break; // B for PowerBI / Analytics
        case 'l': hash = '#/network'; break;
        case 'c':
          // Permettre le copier-coller classique (Ctrl+C) s'il y a du texte sélectionné
          if (window.getSelection().toString().length > 0) return;
          hash = '#/command';
          break;
      }

      if (hash) {
        e.preventDefault(); // Empêche le comportement par défaut (Sauvegarder, Imprimer, Historique...)
        window.location.hash = hash;
      }
    }
  });
}
