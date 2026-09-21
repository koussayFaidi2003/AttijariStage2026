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

  // If news.image is provided, use it, otherwise use a placeholder path for the user to replace manually.
  const imageUrl = news.image || `/assets/images/news-${news.id}.jpg`;

  card.innerHTML = `
    <div class="news-card-image" style="position: relative; overflow: hidden; background: #0f172a;">
      <img src="${imageUrl}" alt="${news.title}" style="width: 100%; height: 100%; object-fit: cover;" />
      <!-- Overlay gradient to ensure text readability if needed -->
      <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,23,42,0.8) 0%, transparent 50%); pointer-events: none;"></div>
      
      <span class="news-card-category" style="background: ${color}; position: absolute; top: 12px; left: 12px; z-index: 2;">
        ${category}
      </span>
      ${news.region ? `<span style="position: absolute; top: 12px; right: 12px; font-size: 11px; padding: 2px 6px; border-radius: 4px; background: rgba(15,23,42,0.7); backdrop-filter: blur(4px); color: #cbd5e1; z-index: 2;">${news.region}</span>` : ''}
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
