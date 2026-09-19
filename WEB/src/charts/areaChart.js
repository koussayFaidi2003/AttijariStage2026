// =========================================================
// AREA CHART — Chart.js Area / Line Chart Helper
// =========================================================

import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Filler,
  Tooltip,
  Legend
);

export function createAreaChart(canvasEl, { labels, datasets, title = '', yUnit = '' }) {
  if (!canvasEl) return null;

  const ctx = canvasEl.getContext('2d');

  const chartDatasets = datasets.map((ds) => {
    const color = ds.color || '#3b82f6';
    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, ds.fillColor || `${color}40`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    return {
      label: ds.label,
      data: ds.data,
      borderColor: color,
      backgroundColor: gradient,
      fill: true,
      tension: 0.35,
      pointRadius: 3,
      pointHoverRadius: 6,
      pointBackgroundColor: color,
      borderWidth: 2,
    };
  });

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: chartDatasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          display: datasets.length > 1,
          position: 'top',
          labels: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 12 },
            boxWidth: 12,
            usePointStyle: true,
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
          callbacks: {
            label: (context) => ` ${context.dataset.label}: ${context.parsed.y}${yUnit}`,
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)',
            drawBorder: false,
          },
          ticks: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 11 },
          }
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)',
            drawBorder: false,
          },
          ticks: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 11 },
            callback: (val) => `${val}${yUnit}`
          }
        }
      }
    }
  });

  return chart;
}
