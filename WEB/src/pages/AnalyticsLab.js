// =========================================================
// ANALYTICS LAB — Power BI Live Report
// =========================================================

import { icons } from '../utils/icons.js';

export function renderAnalyticsLab(container) {
  // Direct Power BI URL with filters and page tabs hidden
  const directPowerBiUrl = 'https://app.powerbi.com/groups/999e0472-4050-4a27-84c0-cd03b4ee5f8c/reports/87b55581-1aa9-4f73-bc71-3ccb1bf923c1/276ade754416359674ae?experience=power-bi&filterPaneEnabled=false&navContentPaneEnabled=false';
  
  // Power BI official iframe embed URL (filterPaneEnabled=false, navContentPaneEnabled=false)
  const embedPowerBiUrl = 'https://app.powerbi.com/reportEmbed?reportId=87b55581-1aa9-4f73-bc71-3ccb1bf923c1&groupId=999e0472-4050-4a27-84c0-cd03b4ee5f8c&autoAuth=true&pageName=276ade754416359674ae&filterPaneEnabled=false&navContentPaneEnabled=false';

  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Analytics Lab</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.barChart}
            <span>Power BI Live Report</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Attijari Enterprise Workspace</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Rapport Connecté</span>
          </span>
        </div>
      </div>

      <!-- Actions -->
      <div style="display: flex; gap: var(--space-2); align-items: center; flex-wrap: wrap;">
        <button class="btn btn-secondary btn-sm" id="btn-bi-reload" title="Recharger le rapport">
          ${icons.refresh}
          <span>Actualiser</span>
        </button>
        <a href="${directPowerBiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" title="Ouvrir dans Power BI">
          ${icons.externalLink}
          <span>Ouvrir dans Power BI</span>
        </a>
        <button class="btn btn-primary btn-sm" id="btn-bi-fs" title="Plein écran">
          ${icons.maximize}
          <span>Plein écran</span>
        </button>
      </div>
    </div>

    <!-- Clean Power BI Container (No filter pane, no bottom page tabs) -->
    <div class="card" id="powerbi-wrapper" style="padding: 0; overflow: hidden; border: 1px solid var(--color-border); background: var(--color-surface); box-shadow: var(--shadow-xl); border-radius: var(--radius-xl); height: calc(100vh - 165px); min-height: 700px; display: flex; flex-direction: column;">
      <iframe
        id="powerbi-frame"
        src="${embedPowerBiUrl}"
        title="Attijari Power BI Report"
        style="width: 100%; height: 100%; flex: 1; border: none; display: block;"
        allowFullScreen="true"
        allow="fullscreen"
      ></iframe>
    </div>
  `;

  const iframe = container.querySelector('#powerbi-frame');
  const reloadBtn = container.querySelector('#btn-bi-reload');
  const fsBtn = container.querySelector('#btn-bi-fs');
  const wrapper = container.querySelector('#powerbi-wrapper');

  // Reload iframe
  reloadBtn.addEventListener('click', () => {
    reloadBtn.innerHTML = `<span>Rechargement...</span>`;
    if (iframe) {
      iframe.src = embedPowerBiUrl;
    }
    setTimeout(() => {
      reloadBtn.innerHTML = `${icons.checkCircle} <span>Actualisé</span>`;
      setTimeout(() => {
        reloadBtn.innerHTML = `${icons.refresh} <span>Actualiser</span>`;
      }, 1500);
    }, 600);
  });

  // Fullscreen button
  fsBtn.addEventListener('click', () => {
    if (wrapper.requestFullscreen) {
      wrapper.requestFullscreen();
    } else if (wrapper.webkitRequestFullscreen) {
      wrapper.webkitRequestFullscreen();
    }
  });

  return () => {
    // Cleanup if needed
  };
}
