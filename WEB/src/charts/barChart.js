// =========================================================
// BAR CHART — Chart.js Bar Helper
// =========================================================

import {
  Chart,
  BarController,
  BarElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  BarController,
  BarElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

export function createBarChart(canvasEl, { labels, datasets, yUnit = '', horizontal = false }) {
  if (!canvasEl) return null;

  const ctx = canvasEl.getContext('2d');

  const chartDatasets = datasets.map((ds) => ({
    label: ds.label,
    data: ds.data,
    backgroundColor: ds.color || '#3b82f6',
    borderRadius: 6,
    borderSkipped: false,
    barPercentage: 0.6,
  }));

  const chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: chartDatasets,
    },
    options: {
      indexAxis: horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: datasets.length > 1,
          position: 'top',
          labels: {
            color: '#94a3b8',
            font: { family: 'Inter', size: 12 },
            boxWidth: 10,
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
            label: (context) => ` ${context.dataset.label}: ${context.raw}${yUnit}`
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
