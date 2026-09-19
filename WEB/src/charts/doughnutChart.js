// =========================================================
// DOUGHNUT CHART — Chart.js Doughnut Helper
// =========================================================

import {
  Chart,
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  DoughnutController,
  ArcElement,
  Tooltip,
  Legend
);

export function createDoughnutChart(canvasEl, { labels, data, colors, cutout = '75%' }) {
  if (!canvasEl) return null;

  const ctx = canvasEl.getContext('2d');

  const chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors || ['#22c55e', '#f59e0b', '#ef4444', '#64748b'],
          borderWidth: 0,
          hoverOffset: 4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 12 },
            boxWidth: 10,
            usePointStyle: true,
            padding: 14,
          }
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          titleFont: { family: 'Inter', size: 12, weight: '600' },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 10,
          cornerRadius: 8,
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
        }
      }
    }
  });

  return chart;
}
