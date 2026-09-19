// =========================================================
// NEWS CARD COMPONENT
// =========================================================

import { formatShortDate } from '../utils/formatters.js';
import { icons } from '../utils/icons.js';

export function createNewsCard(news, onClick = null) {
  const card = document.createElement('div');
  card.className = 'news-card';
  card.dataset.newsId = news.id;

  const color = news.imageColor || '#3b82f6';
  const category = news.category || 'Intelligence';
  const formattedDate = formatShortDate(news.date);

  // High-tech geometric SVG pattern for banner
  const svgPattern = `
    <svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="news-grad-${news.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.35" />
          <stop offset="60%" stop-color="#0f172a" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#0b0f19" stop-opacity="1" />
        </linearGradient>
        <pattern id="grid-${news.id}" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#news-grad-${news.id})" />
      <rect width="100%" height="100%" fill="url(#grid-${news.id})" />
      <circle cx="340" cy="40" r="70" fill="${color}" fill-opacity="0.15" />
      <path d="M-20,120 Q120,40 240,110 T440,70" fill="none" stroke="${color}" stroke-opacity="0.35" stroke-width="2" />
      <path d="M-20,140 Q150,60 280,130 T440,90" fill="none" stroke="${color}" stroke-opacity="0.2" stroke-width="1" />
    </svg>
  `;

  card.innerHTML = `
    <div class="news-card-image">
      ${svgPattern}
      <span class="news-card-category" style="background: ${color};">
        ${category}
      </span>
      ${news.region ? `<span style="position: absolute; top: 12px; right: 12px; font-size: 11px; padding: 2px 6px; border-radius: 4px; background: rgba(15,23,42,0.7); backdrop-filter: blur(4px); color: #cbd5e1;">${news.region}</span>` : ''}
    </div>
    <div class="news-card-body">
      <div class="news-card-title">${news.title}</div>
      <div class="news-card-excerpt">${news.excerpt}</div>
      <div class="news-card-footer">
        <span class="news-card-date">${formattedDate}</span>
        <span class="news-card-read-more" style="display: flex; align-items: center; gap: 4px;">
          <span>Read Analysis</span>
          ${icons.arrowRight}
        </span>
      </div>
    </div>
  `;

  if (onClick) {
    card.addEventListener('click', () => onClick(news));
  }

  return card;
}
