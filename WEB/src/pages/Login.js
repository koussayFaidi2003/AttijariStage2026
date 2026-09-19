// =========================================================
// LOGIN PAGE — Interactive Portal Entry
// =========================================================

import { login, getState } from '../state.js';
import { mockUsers } from '../data/mockUsers.js';
import { icons } from '../utils/icons.js';
import { navigate } from '../router.js';

export function renderLogin(container) {
  let animId = null;

  container.innerHTML = `
    <div class="login-page">
      <div class="login-bg-canvas">
        <canvas id="login-particles"></canvas>
      </div>

      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="login-logo">
              <img src="/logo.png" alt="Logo" style="width: 36px; height: 36px; object-fit: contain; border-radius: 6px;" onerror="this.outerHTML='${icons.shield.replace(/"/g, "'")}'" />
            </div>
            <h1 class="login-title" style="font-size: 22px;">Network Intelligence</h1>
            <p class="login-subtitle">Attijari Bank • Supervision & Decision Portal</p>
          </div>

          <form class="login-form" id="login-form">
            <div class="login-input-group">
              <label for="login-email">Enterprise Email</label>
              <div class="login-input-wrapper">
                ${icons.mail}
                <input type="email" id="login-email" value="${mockUsers[0].email}" required placeholder="user@attijari.tn" />
              </div>
            </div>

            <div class="login-input-group">
              <label for="login-password">Password</label>
              <div class="login-input-wrapper">
                ${icons.lock}
                <input type="password" id="login-password" value="demo2026" required placeholder="••••••••" />
              </div>
            </div>

            <div class="login-options">
              <label class="login-remember">
                <input type="checkbox" checked />
                <span>Keep session active</span>
              </label>
              <span class="login-forgot">Forgot credentials?</span>
            </div>

            <button type="submit" class="login-btn" id="login-submit-btn">
              <span class="btn-text">Authenticate & Access Hub</span>
            </button>

            <div class="login-role-select">
              <div class="login-role-label">Or quickly switch demo persona:</div>
              <div class="login-roles" id="demo-roles-container">
                ${mockUsers.map(user => `
                  <button type="button" class="login-role-option ${user.id === mockUsers[0].id ? 'active' : ''}" data-user-id="${user.id}">
                    <div style="font-weight: 600; font-size: 12px;">${user.role}</div>
                    <div style="font-size: 11px; opacity: 0.7;">${user.name}</div>
                  </button>
                `).join('')}
              </div>
            </div>
          </form>

          <div class="login-footer">
            Attijari Stage 2026 • GNS3 FortiGate Infrastructure Simulated Hub
          </div>
        </div>
      </div>
    </div>
  `;

  // Setup animated particle canvas
  const canvas = container.querySelector('#login-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Particle nodes
    const particleCount = Math.min(Math.floor((width * height) / 16000), 70);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1.5,
        color: i % 4 === 0 ? '#3b82f6' : (i % 6 === 0 ? '#06b6d4' : '#64748b'),
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw and move particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(animate);
    }

    animate();
  }

  // Handle demo role selection
  let selectedUser = mockUsers[0];
  const roleButtons = container.querySelectorAll('.login-role-option');
  const emailInput = container.querySelector('#login-email');

  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const uId = Number(btn.dataset.userId);
      selectedUser = mockUsers.find(u => u.id === uId) || mockUsers[0];
      emailInput.value = selectedUser.email;
      roleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Handle Form Submit
  const form = container.querySelector('#login-form');
  const submitBtn = container.querySelector('#login-submit-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = `<span>Authenticating Session...</span>`;

    setTimeout(() => {
      login(selectedUser);
      navigate('#/cockpit');
    }, 450);
  });

  return () => {
    if (animId) cancelAnimationFrame(animId);
  };
}
