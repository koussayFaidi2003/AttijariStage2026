// =========================================================
// DATA TABLE COMPONENT — Filterable, Sortable, Searchable
// =========================================================

import { icons } from '../utils/icons.js';

export function createDataTable({
  columns,
  data,
  searchPlaceholder = 'Search records...',
  filterOptions = [],
  onRowClick = null,
  emptyMessage = 'No matching records found'
}) {
  const wrapper = document.createElement('div');
  wrapper.className = 'data-table-wrapper';

  let currentData = [...data];
  let currentSort = { col: null, dir: 'asc' };
  let searchTerm = '';
  let activeFilter = 'all';

  // Toolbar
  const toolbar = document.createElement('div');
  toolbar.className = 'data-table-toolbar';

  // Search
  const searchEl = document.createElement('div');
  searchEl.className = 'data-table-search';
  searchEl.innerHTML = `
    ${icons.search}
    <input type="text" placeholder="${searchPlaceholder}" />
  `;
  const searchInput = searchEl.querySelector('input');

  // Filters
  const filterEl = document.createElement('div');
  filterEl.className = 'data-table-filters';

  if (filterOptions.length > 0) {
    const select = document.createElement('select');
    select.className = 'btn btn-secondary btn-sm';
    select.style.padding = 'var(--space-2) var(--space-3)';
    select.innerHTML = `
      <option value="all">All Categories</option>
      ${filterOptions.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
    `;
    select.addEventListener('change', (e) => {
      activeFilter = e.target.value;
      updateTable();
    });
    filterEl.appendChild(select);
  }

  toolbar.appendChild(searchEl);
  toolbar.appendChild(filterEl);
  wrapper.appendChild(toolbar);

  // Table container
  const tableContainer = document.createElement('div');
  tableContainer.style.overflowX = 'auto';

  const table = document.createElement('table');
  table.className = 'data-table';

  // Thead
  const thead = document.createElement('thead');
  const trHead = document.createElement('tr');

  columns.forEach(col => {
    const th = document.createElement('th');
    th.innerHTML = `
      <span>${col.label}</span>
      ${col.sortable !== false ? '<span class="sort-icon">▲▼</span>' : ''}
    `;
    if (col.sortable !== false) {
      th.style.cursor = 'pointer';
      th.addEventListener('click', () => {
        if (currentSort.col === col.key) {
          currentSort.dir = currentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          currentSort.col = col.key;
          currentSort.dir = 'asc';
        }
        thead.querySelectorAll('th').forEach(t => t.classList.remove('sorted'));
        th.classList.add('sorted');
        const icon = th.querySelector('.sort-icon');
        if (icon) icon.textContent = currentSort.dir === 'asc' ? '▲' : '▼';
        updateTable();
      });
    }
    trHead.appendChild(th);
  });

  thead.appendChild(trHead);
  table.appendChild(thead);

  // Tbody
  const tbody = document.createElement('tbody');
  table.appendChild(tbody);
  tableContainer.appendChild(table);
  wrapper.appendChild(tableContainer);

  // Filter & render function
  function updateTable() {
    let filtered = [...data];

    // Filter by category/device if active
    if (activeFilter !== 'all') {
      filtered = filtered.filter(item => {
        return item.device?.toLowerCase() === activeFilter.toLowerCase() ||
               item.severity?.toLowerCase() === activeFilter.toLowerCase() ||
               item.status?.toLowerCase() === activeFilter.toLowerCase();
      });
    }

    // Search term
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(item => {
        return Object.values(item).some(val => 
          String(val).toLowerCase().includes(q)
        );
      });
    }

    // Sort
    if (currentSort.col) {
      filtered.sort((a, b) => {
        let valA = a[currentSort.col];
        let valB = b[currentSort.col];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return currentSort.dir === 'asc' ? valA - valB : valB - valA;
        }
        valA = String(valA || '').toLowerCase();
        valB = String(valB || '').toLowerCase();
        return currentSort.dir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    // Render rows
    tbody.innerHTML = '';
    if (filtered.length === 0) {
      const emptyTr = document.createElement('tr');
      emptyTr.innerHTML = `
        <td colspan="${columns.length}" style="text-align: center; padding: var(--space-8); color: var(--color-text-muted);">
          ${emptyMessage}
        </td>
      `;
      tbody.appendChild(emptyTr);
      return;
    }

    filtered.forEach(row => {
      const tr = document.createElement('tr');
      tr.style.cursor = onRowClick ? 'pointer' : 'default';

      columns.forEach(col => {
        const td = document.createElement('td');
        if (col.render) {
          td.innerHTML = col.render(row[col.key], row);
        } else {
          td.textContent = row[col.key] !== undefined ? row[col.key] : '—';
        }
        tr.appendChild(td);
      });

      if (onRowClick) {
        tr.addEventListener('click', () => onRowClick(row));
      }

      tbody.appendChild(tr);
    });
  }

  // Search input listener
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    updateTable();
  });

  // Initial render
  updateTable();

  return wrapper;
}
