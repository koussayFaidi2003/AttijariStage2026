// =========================================================
// KPI CARD COMPONENT
// =========================================================

import { icons } from '../utils/icons.js';
import { createSparklineSVG } from '../charts/sparkline.js';

export function createKPICard(kpi) {
  const card = document.createElement('div');
  card.className = 'kpi-card';
  card.dataset.kpiId = kpi.id;

  const iconSvg = icons[kpi.icon] || icons.activity;
  
  let trendIcon = icons.trendUp;
  if (kpi.trend === 'down') trendIcon = icons.trendDown;
  if (kpi.trend === 'flat') trendIcon = '—';

  const sparklineColor =
    kpi.color === 'green' ? '#22c55e' :
    kpi.color === 'red' ? '#ef4444' :
    kpi.color === 'orange' ? '#f59e0b' :
    kpi.color === 'purple' ? '#a855f7' :
    kpi.color === 'cyan' ? '#06b6d4' : '#3b82f6';

  const sparklineSVG = createSparklineSVG(kpi.sparkline, sparklineColor, 75, 26);

  card.innerHTML = `
    <div class="kpi-header">
      <span class="kpi-label">${kpi.label}</span>
      <div class="kpi-icon ${kpi.color}">
        ${iconSvg}
      </div>
    </div>
    <div class="kpi-value">
      <span class="counter-val">${kpi.value}</span><span style="font-size: 0.65em; color: var(--color-text-muted); margin-left: 2px;">${kpi.suffix || ''}</span>
    </div>
    <div class="kpi-footer">
      <div class="kpi-trend ${kpi.trend}">
        ${typeof trendIcon === 'string' && trendIcon.startsWith('<svg') ? trendIcon : `<span>${trendIcon}</span>`}
        <span>${kpi.trendValue}</span>
      </div>
      <div class="kpi-sparkline">
        ${sparklineSVG}
      </div>
    </div>
  `;

  return card;
}
