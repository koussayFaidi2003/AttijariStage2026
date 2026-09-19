// =========================================================
// TIMELINE COMPONENT
// =========================================================

export function createTimeline(events = []) {
  const container = document.createElement('div');
  container.className = 'timeline';

  events.forEach(item => {
    const el = document.createElement('div');
    el.className = 'timeline-item';

    const severity = item.severity || 'info';

    el.innerHTML = `
      <div class="timeline-dot ${severity}"></div>
      <div class="timeline-time">${item.time} &bull; <strong style="color: var(--color-text-primary);">${item.device}</strong></div>
      <div class="timeline-title">${item.event}</div>
      <div class="timeline-desc">${item.description}</div>
    `;

    container.appendChild(el);
  });

  return container;
}
