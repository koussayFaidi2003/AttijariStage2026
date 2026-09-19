// =========================================================
// STATUS BADGE COMPONENT
// =========================================================

export function createStatusBadge(status, label = null) {
  const s = (status || 'info').toLowerCase();
  const displayLabel = label || (s.charAt(0).toUpperCase() + s.slice(1));
  
  const span = document.createElement('span');
  span.className = `badge badge-${s}`;
  span.innerHTML = `
    <span class="status-dot ${s}"></span>
    <span>${displayLabel}</span>
  `;
  return span;
}

export function getStatusBadgeHTML(status, label = null) {
  const s = (status || 'info').toLowerCase();
  const displayLabel = label || (s.charAt(0).toUpperCase() + s.slice(1));
  return `
    <span class="badge badge-${s}">
      <span class="status-dot ${s}"></span>
      <span>${displayLabel}</span>
    </span>
  `;
}
