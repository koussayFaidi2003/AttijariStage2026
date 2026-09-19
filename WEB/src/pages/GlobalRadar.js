// =========================================================
// GLOBAL RADAR — Cybersecurity, Banking & Tech Intelligence
// =========================================================

import { icons } from '../utils/icons.js';
import { mockNews } from '../data/mockNews.js';
import { createNewsCard } from '../components/NewsCard.js';
import { openModal } from '../components/Modal.js';
import { getState } from '../state.js';
import { getRoleConfig, prioritizeByRole } from '../utils/roleConfig.js';

export function renderGlobalRadar(container) {
  const state = getState();
  const user = state.currentUser || { roleId: 'network_manager' };
  const roleCfg = getRoleConfig(user.roleId || 'network_manager');

  // Prioritize articles based on role
  const sortedNews = prioritizeByRole(mockNews, roleCfg, 'category');
  const featuredArticle = sortedNews.find(n => n.featured) || sortedNews[0];
  const remainingNews = sortedNews.filter(n => n.id !== featuredArticle.id);

  const categories = [
    'All Categories',
    'Cybersecurity',
    'Network',
    'Infrastructure',
    'Technology',
    'Cloud',
    'Telecom',
    'AI'
  ];

  container.innerHTML = `
    <!-- Header -->
    <div class="page-header" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4);">
      <div>
        <h1 class="page-header-greeting">Global Radar</h1>
        <div class="page-header-meta">
          <span class="page-header-tag" style="color: var(--color-primary); font-weight: 600;">
            ${icons.radar}
            <span>Open-Source Cyber & Telecom Intelligence</span>
          </span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-tag">Targeting Financial & Banking Infrastructure</span>
          <span style="color: var(--color-border);">&bull;</span>
          <span class="page-header-status healthy">
            <span class="status-dot healthy"></span>
            <span>Feed Active: 16 Stories Processed</span>
          </span>
        </div>
      </div>

      <div style="display: flex; gap: var(--space-2); align-items: center;">
        <div class="data-table-search" style="min-width: 220px;">
          ${icons.search}
          <input type="text" id="radar-search-input" placeholder="Search news feeds..." />
        </div>
      </div>
    </div>

    <!-- Featured Hero Story -->
    <div class="card" id="radar-hero-card" style="padding: 0; overflow: hidden; margin-bottom: var(--space-8); cursor: pointer; border: 1px solid var(--color-border); background: linear-gradient(135deg, rgba(30,38,66,0.9) 0%, rgba(15,23,42,0.95) 100%);">
      <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 0;">
        <div style="padding: var(--space-8); display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: var(--space-3);">
              <span class="badge badge-critical">Featured Intelligence</span>
              <span class="badge badge-primary">${featuredArticle.category}</span>
              <span style="font-size: 12px; color: var(--color-text-muted);">&bull; ${featuredArticle.date}</span>
            </div>
            <h2 style="font-size: 22px; font-weight: 700; line-height: 1.3; margin-bottom: var(--space-3); color: var(--color-text-primary);">
              ${featuredArticle.title}
            </h2>
            <p style="font-size: 14px; color: var(--color-text-secondary); line-height: 1.6;">
              ${featuredArticle.excerpt}
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-4); margin-top: var(--space-6);">
            <button class="btn btn-primary btn-sm">
              <span>Read Threat Analysis</span>
              ${icons.arrowRight}
            </button>
            <span style="font-size: 12px; color: var(--color-text-muted);">Region: <strong>${featuredArticle.region || 'MENA / Global'}</strong></span>
          </div>
        </div>

        <div style="background: var(--color-bg-secondary); min-height: 240px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;">
          <svg width="100%" height="100%" viewBox="0 0 500 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ef4444" stop-opacity="0.3" />
                <stop offset="100%" stop-color="#1e2642" stop-opacity="0.9" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grad)" />
            <circle cx="250" cy="150" r="90" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4,4" />
            <circle cx="250" cy="150" r="140" fill="none" stroke="#3b82f6" stroke-width="1" stroke-dasharray="8,8" />
            <path d="M50,150 L450,150 M250,20 L250,280" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
            <circle cx="250" cy="150" r="6" fill="#ef4444" />
          </svg>
          <div style="position: absolute; bottom: 16px; right: 16px; font-size: 11px; color: var(--color-text-muted); background: rgba(0,0,0,0.6); padding: 4px 8px; border-radius: 4px;">
            Attijari Cyber Threat Radar
          </div>
        </div>
      </div>
    </div>

    <!-- Category Filter Tabs -->
    <div class="tabs" id="radar-tabs" style="margin-bottom: var(--space-6);">
      ${categories.map((c, i) => `
        <div class="tab ${i === 0 ? 'active' : ''}" data-category="${c}">
          ${c}
        </div>
      `).join('')}
    </div>

    <!-- News Grid Container -->
    <div class="grid grid-3" id="radar-news-grid" style="gap: var(--space-5);"></div>
  `;

  const newsGrid = container.querySelector('#radar-news-grid');
  let activeCategory = 'All Categories';
  let searchTerm = '';

  function openArticleModal(item) {
    openModal({
      title: item.title,
      maxWidth: '680px',
      contentHTML: `
        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
          <div style="display: flex; gap: 8px; align-items: center; font-size: 12px; color: var(--color-text-muted);">
            <span class="badge badge-primary">${item.category}</span>
            <span>Region: <strong>${item.region || 'International'}</strong></span>
            <span>&bull;</span>
            <span>Published: ${item.date}</span>
          </div>

          <div style="font-size: 14px; line-height: 1.6; color: var(--color-text-secondary);">
            <p style="font-size: 15px; font-weight: 500; color: var(--color-text-primary); margin-bottom: 12px;">
              ${item.excerpt}
            </p>
            <p style="margin-bottom: 12px;">
              Enterprise security advisory: Modern financial networks require synchronized telemetry between Central Hub gateways and regional agency endpoints.
              The FortiGate cluster deployed at Attijari leverages automated policy synchronization, IPSec route-based failover, and deep packet inspection to mitigate lateral infection.
            </p>
            <div class="card" style="background: var(--color-bg-secondary); margin-top: 12px;">
              <div style="font-weight: 600; font-size: 13px; color: var(--color-text-primary); margin-bottom: 4px;">Supervision Guidance</div>
              <div style="font-size: 12px; color: var(--color-text-secondary);">
                Maintain signature database updates on SiegeFW, AG1FW, and AG2FW. Current signature level is synchronized.
              </div>
            </div>
          </div>
        </div>
      `
    });
  }

  function renderGrid() {
    newsGrid.innerHTML = '';
    let filtered = [...remainingNews];

    if (activeCategory !== 'All Categories') {
      filtered = filtered.filter(n => n.category.toLowerCase() === activeCategory.toLowerCase());
    }

    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(q) || 
        n.excerpt.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      newsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 48px; text-align: center; color: var(--color-text-muted);">
          No radar articles match the selected category or search query.
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      newsGrid.appendChild(createNewsCard(item, openArticleModal));
    });
  }

  // Hero click
  container.querySelector('#radar-hero-card').addEventListener('click', () => {
    openArticleModal(featuredArticle);
  });

  // Tab listeners
  const tabs = container.querySelectorAll('#radar-tabs .tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      renderGrid();
    });
  });

  // Search input
  const searchInput = container.querySelector('#radar-search-input');
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderGrid();
  });

  renderGrid();
}
