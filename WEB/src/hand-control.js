// =========================================================
// HAND GESTURE CONTROL — MediaPipe hands for Attijari NOC
// Adapted from WebVerde (VitaOra) hand-control.js
// =========================================================

export const HandControl = {
  // ─── State ───
  isActive: false,
  isLoaded: false,
  hands: null,
  camera: null,
  videoEl: null,
  canvasEl: null,
  ctxCanvas: null,

  // Cursor
  cursorX: window.innerWidth / 2,
  cursorY: window.innerHeight / 2,
  targetX: window.innerWidth / 2,
  targetY: window.innerHeight / 2,
  SMOOTHING: 0.25,

  // Dwell click (hold cursor still to click)
  dwellStartTime: 0,
  dwellX: 0,
  dwellY: 0,
  DWELL_DURATION: 1500,
  DWELL_RADIUS: 40,
  lastClickTime: 0,
  CLICK_COOLDOWN: 1000,
  isDwelling: false,

  // Navigation hold
  holdGesture: null,
  holdStartTime: 0,
  HOLD_DURATION: 2000,
  NAV_DEBOUNCE: 500,
  hasNavigated: false,

  // Scroll
  SCROLL_SPEED: 14,

  // DOM refs
  fabBtn: null,
  cursorEl: null,
  previewEl: null,
  guideEl: null,
  navHud: null,

  // Pages (hash-based SPA routes)
  PAGES: [
    { name: 'Executive Cockpit', hash: '#/cockpit',  icon: '📊' },
    { name: 'Live Network',      hash: '#/network',  icon: '🌐' },
    { name: 'Command Center',    hash: '#/command',  icon: '🖥️' },
    { name: 'Analytics Lab',     hash: '#/analytics',icon: '🔬' },
    { name: 'Decision Center',   hash: '#/decision', icon: '⚡' },
  ],

  init() {
    this.injectHTML();
  },

  injectHTML() {
    // FAB button
    const fab = document.createElement('button');
    fab.className = 'hand-control-fab';
    fab.id = 'hand-control-fab';
    fab.innerHTML = '✋<span class="fab-tooltip">Contrôle gestuel</span>';
    fab.onclick = () => this.toggle();
    document.body.appendChild(fab);
    this.fabBtn = fab;

    // Virtual cursor
    const cursor = document.createElement('div');
    cursor.className = 'hand-cursor';
    cursor.id = 'hand-cursor';
    cursor.innerHTML = '<div class="hand-cursor-dot"></div>';
    document.body.appendChild(cursor);
    this.cursorEl = cursor;

    // Webcam preview panel
    const preview = document.createElement('div');
    preview.className = 'hand-webcam-preview';
    preview.id = 'hand-webcam-preview';
    preview.innerHTML = `
      <div class="hand-webcam-header">
        <div class="hand-webcam-header-left">
          <span class="rec-dot"></span>
          <span>TRACKING</span>
        </div>
        <div class="hand-webcam-actions">
          <button class="hand-webcam-btn" onclick="window._HandControl.toggleMinimize()" title="Minimiser">−</button>
          <button class="hand-webcam-btn" onclick="window._HandControl.showGuide()" title="Aide">?</button>
        </div>
      </div>
      <div class="hand-webcam-body">
        <video id="hand-video" autoplay muted playsinline></video>
        <canvas id="hand-canvas"></canvas>
        <div class="hand-webcam-zones">
          <div class="hand-zone-up" id="hand-zone-up">
            <span class="hand-zone-label">↑ HAUT</span>
          </div>
          <div class="hand-zone-down" id="hand-zone-down">
            <span class="hand-zone-label">↓ BAS</span>
          </div>
        </div>
      </div>
      <div class="hand-webcam-footer">
        <div class="hand-gesture-label">
          <span class="gesture-icon" id="gesture-icon">✋</span>
          <span>Geste: <span class="gesture-name" id="gesture-name">En attente</span></span>
        </div>
      </div>
    `;
    document.body.appendChild(preview);
    this.previewEl = preview;

    // Scroll arrows
    const arrowUp = document.createElement('div');
    arrowUp.className = 'hand-scroll-arrow up';
    arrowUp.id = 'hand-scroll-up';
    arrowUp.innerHTML = '<span>↑</span><span>Scroll</span>';
    document.body.appendChild(arrowUp);

    const arrowDown = document.createElement('div');
    arrowDown.className = 'hand-scroll-arrow down';
    arrowDown.id = 'hand-scroll-down';
    arrowDown.innerHTML = '<span>↓</span><span>Scroll</span>';
    document.body.appendChild(arrowDown);

    // Navigation HUD
    const hud = document.createElement('div');
    hud.className = 'hand-nav-hud';
    hud.id = 'hand-nav-hud';
    hud.innerHTML = `
      <div class="hand-nav-hud-icon" id="nav-hud-icon">☝️</div>
      <div class="hand-nav-hud-title" id="nav-hud-title">Navigation</div>
      <div class="hand-nav-hud-page" id="nav-hud-page">Page 1</div>
      <div class="hand-nav-progress">
        <div class="hand-nav-progress-bar" id="nav-progress-bar"></div>
      </div>
      <div class="hand-nav-hint">Maintenez le geste pour naviguer...</div>
    `;
    document.body.appendChild(hud);
    this.navHud = hud;

    // Gesture guide
    const guide = document.createElement('div');
    guide.className = 'gesture-guide';
    guide.id = 'gesture-guide';
    guide.innerHTML = `
      <div class="gesture-guide-title">✋ Contrôle Gestuel</div>
      <p class="gesture-guide-subtitle">Naviguez sans souris avec vos mains</p>
      <div class="gesture-guide-list">
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">✊</div>
          <div class="gesture-guide-info">
            <h4>Poing fermé = Curseur</h4>
            <p>Fermez la main pour déplacer le curseur sur l'écran</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">⏳</div>
          <div class="gesture-guide-info">
            <h4>Rester immobile = Clic</h4>
            <p>Gardez le poing immobile 1.5s sur un élément pour cliquer</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">✋</div>
          <div class="gesture-guide-info">
            <h4>Main ouverte = Scroll</h4>
            <p>Ouvrez la main — doigts en haut ↑ monte, en bas ↓ descend</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">☝️</div>
          <div class="gesture-guide-info">
            <h4>1 doigt = Executive Cockpit</h4>
            <p>Levez seulement l'index, maintenez 2s</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">✌️</div>
          <div class="gesture-guide-info">
            <h4>2 doigts = Live Network</h4>
            <p>Levez index + majeur, maintenez 2s</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">🤟</div>
          <div class="gesture-guide-info">
            <h4>3 doigts = Command Center</h4>
            <p>Levez index + majeur + annulaire, maintenez 2s</p>
          </div>
        </div>
        <div class="gesture-guide-item">
          <div class="gesture-guide-emoji">🖐️</div>
          <div class="gesture-guide-info">
            <h4>4 doigts = Analytics Lab</h4>
            <p>Levez 4 doigts (sauf pouce), maintenez 2s</p>
          </div>
        </div>
      </div>
      <button class="gesture-guide-close" onclick="window._HandControl.hideGuide()">
        ✓ C'est parti !
      </button>
    `;
    document.body.appendChild(guide);
    this.guideEl = guide;

    // Expose globally for inline onclick handlers
    window._HandControl = this;
  },

  // ────────────────────────────────────────────────
  // START / STOP / TOGGLE
  // ────────────────────────────────────────────────

  async toggle() {
    if (this.isActive) this.stop(); else await this.start();
  },

  async start() {
    this.fabBtn.classList.add('active');
    this.fabBtn.innerHTML = '<span class="hand-fab-spinner"></span><span class="fab-tooltip">Chargement...</span>';

    try {
      if (!this.isLoaded) await this.loadMediaPipe();
      await this.startCamera();

      this.isActive = true;
      this.previewEl.classList.add('visible');
      this.fabBtn.innerHTML = '✋<span class="fab-tooltip">Désactiver</span>';

      if (!localStorage.getItem('attijariHandGuideShown')) {
        this.showGuide();
        localStorage.setItem('attijariHandGuideShown', 'true');
      }

      this._animLoop = this._animLoop.bind(this);
      requestAnimationFrame(this._animLoop);
    } catch (err) {
      console.error('Hand control error:', err);
      this.fabBtn.classList.remove('active');
      this.fabBtn.innerHTML = '✋<span class="fab-tooltip">Contrôle gestuel</span>';
      alert('Erreur caméra: ' + err.message);
    }
  },

  stop() {
    this.isActive = false;
    this.fabBtn.classList.remove('active');
    this.fabBtn.innerHTML = '✋<span class="fab-tooltip">Contrôle gestuel</span>';
    this.previewEl.classList.remove('visible');
    this.cursorEl.classList.remove('visible');
    this.navHud.classList.remove('visible');
    this.clearScrollZones();

    if (this.camera) { this.camera.stop(); this.camera = null; }
    if (this.videoEl && this.videoEl.srcObject) {
      this.videoEl.srcObject.getTracks().forEach(t => t.stop());
      this.videoEl.srcObject = null;
    }
  },

  // ────────────────────────────────────────────────
  // MEDIAPIPE LOADING & CAMERA
  // ────────────────────────────────────────────────

  async loadMediaPipe() {
    const libraries = [
      'camera_utils/camera_utils.js',
      'drawing_utils/drawing_utils.js',
      'hands/hands.js'
    ];

    let workingBase = 'https://cdn.jsdelivr.net/npm/@mediapipe/';

    try {
      await this.loadScriptWithFallback(`@mediapipe/${libraries[0]}`, (base) => {
        workingBase = base;
      });
    } catch (e) {
      throw new Error('Impossible de charger les bibliothèques MediaPipe.');
    }

    for (let i = 1; i < libraries.length; i++) {
      const s = document.createElement('script');
      s.src = `${workingBase}${libraries[i]}`;
      s.crossOrigin = 'anonymous';
      await new Promise((res, rej) => {
        s.onload = res;
        s.onerror = rej;
        document.head.appendChild(s);
      });
    }

    this.hands = new Hands({
      locateFile: (file) => `${workingBase}hands/${file}`,
    });

    this.hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.5,
    });

    this.hands.onResults((r) => this.onResults(r));
    this.isLoaded = true;
  },

  async loadScriptWithFallback(libPath, onFound) {
    const cdns = [
      'https://cdn.jsdelivr.net/npm/',
      'https://unpkg.com/'
    ];

    for (let i = 0; i < cdns.length; i++) {
      const base = cdns[i];
      const fullUrl = `${base}${libPath}`;
      try {
        await new Promise((resolve, reject) => {
          if (document.querySelector(`script[src="${fullUrl}"]`)) { resolve(); return; }
          const s = document.createElement('script');
          s.src = fullUrl;
          s.crossOrigin = 'anonymous';
          s.onload = resolve;
          s.onerror = () => reject(new Error(`Failed: ${fullUrl}`));
          document.head.appendChild(s);
        });
        if (onFound) onFound(base + '@mediapipe/');
        return;
      } catch (err) {
        if (i === cdns.length - 1) throw err;
      }
    }
  },

  async startCamera() {
    this.videoEl = document.getElementById('hand-video');
    this.canvasEl = document.getElementById('hand-canvas');
    this.ctxCanvas = this.canvasEl.getContext('2d');
    this.camera = new Camera(this.videoEl, {
      onFrame: async () => {
        if (this.isActive && this.hands) await this.hands.send({ image: this.videoEl });
      },
      width: 320, height: 240,
    });
    await this.camera.start();
  },

  // ────────────────────────────────────────────────
  // CORE GESTURE PROCESSING
  // ────────────────────────────────────────────────

  onResults(results) {
    if (!this.canvasEl || !this.ctxCanvas) return;

    const w = this.canvasEl.width = this.videoEl.videoWidth || 320;
    const h = this.canvasEl.height = this.videoEl.videoHeight || 240;
    this.ctxCanvas.clearRect(0, 0, w, h);

    const detected = results.multiHandLandmarks && results.multiHandLandmarks.length > 0;

    if (detected) {
      const lm = results.multiHandLandmarks[0];
      this.drawHand(lm, w, h);

      const handDirection = this.getHandDirection(lm);
      const fingerCount = this.countFingers(lm, handDirection);
      const isHandOpen = this.isHandOpen(lm);

      if (isHandOpen) {
        this.handleScroll(handDirection);
      } else if (fingerCount >= 1 && fingerCount <= 4) {
        this.handleNavigation(fingerCount);
      } else {
        this.handleCursor(lm);
      }
    } else {
      this.handleNoHand();
    }
  },

  getHandDirection(lm) {
    return lm[12].y < lm[0].y ? 'up' : 'down';
  },

  isHandOpen(lm) {
    const direction = this.getHandDirection(lm);
    let count = 0;
    if (direction === 'up') {
      if (lm[8].y  < lm[6].y)  count++;
      if (lm[12].y < lm[10].y) count++;
      if (lm[16].y < lm[14].y) count++;
      if (lm[20].y < lm[18].y) count++;
    } else {
      if (lm[8].y  > lm[6].y)  count++;
      if (lm[12].y > lm[10].y) count++;
      if (lm[16].y > lm[14].y) count++;
      if (lm[20].y > lm[18].y) count++;
    }
    return count >= 4;
  },

  countFingers(lm, direction) {
    let count = 0;
    if (direction === 'up') {
      if (lm[8].y  < lm[6].y)  count++;
      if (lm[12].y < lm[10].y) count++;
      if (lm[16].y < lm[14].y) count++;
      if (lm[20].y < lm[18].y) count++;
    } else {
      if (lm[8].y  > lm[6].y)  count++;
      if (lm[12].y > lm[10].y) count++;
      if (lm[16].y > lm[14].y) count++;
      if (lm[20].y > lm[18].y) count++;
    }
    return count;
  },

  // ────────────────────────────────────────────────
  // ✋ OPEN HAND = SCROLL
  // ────────────────────────────────────────────────

  handleScroll(direction) {
    const zoneUp    = document.getElementById('hand-zone-up');
    const zoneDown  = document.getElementById('hand-zone-down');
    const arrowUp   = document.getElementById('hand-scroll-up');
    const arrowDown = document.getElementById('hand-scroll-down');

    if (direction === 'up') {
      window.scrollBy({ top: -this.SCROLL_SPEED, behavior: 'auto' });
      zoneUp?.classList.add('active');
      zoneDown?.classList.remove('active');
      arrowUp?.classList.add('visible');
      arrowDown?.classList.remove('visible');
      this.updateDisplay('👆', 'Scroll ↑');
    } else {
      window.scrollBy({ top: this.SCROLL_SPEED, behavior: 'auto' });
      zoneDown?.classList.add('active');
      zoneUp?.classList.remove('active');
      arrowDown?.classList.add('visible');
      arrowUp?.classList.remove('visible');
      this.updateDisplay('👇', 'Scroll ↓');
    }

    this.cursorEl.classList.remove('visible');
    this.holdGesture = null;
    this.navHud.classList.remove('visible');
  },

  // ────────────────────────────────────────────────
  // ☝️✌️🤟 1-4 FINGERS = PAGE NAVIGATION
  // ────────────────────────────────────────────────

  handleNavigation(count) {
    this.clearScrollZones();
    this.cursorEl.classList.remove('visible');

    const now = Date.now();

    if (this.holdGesture === count) {
      const elapsed = now - this.holdStartTime;

      if (elapsed < this.NAV_DEBOUNCE) {
        const emojis = { 1: '☝️', 2: '✌️', 3: '🤟', 4: '🖐️' };
        this.updateDisplay(emojis[count] || '✋', 'Détection...');
        return;
      }

      const navElapsed = elapsed - this.NAV_DEBOUNCE;
      const progress = Math.min(navElapsed / this.HOLD_DURATION, 1);
      this.showNavHUD(count, progress);

      if (progress >= 1 && !this.hasNavigated) {
        this.hasNavigated = true;
        this.navigateToPage(count);
      }
    } else {
      this.holdGesture = count;
      this.holdStartTime = now;
      this.hasNavigated = false;
    }

    const emojis = { 1: '☝️', 2: '✌️', 3: '🤟', 4: '🖐️' };
    const labels  = { 1: 'Page 1', 2: 'Page 2', 3: 'Page 3', 4: 'Page 4' };
    this.updateDisplay(emojis[count] || '✋', labels[count] || 'Nav');
  },

  // ────────────────────────────────────────────────
  // ✊ FIST = MOVE CURSOR + DWELL CLICK
  // ────────────────────────────────────────────────

  handleCursor(lm) {
    const screenX = (1 - lm[0].x) * window.innerWidth;
    const screenY = lm[0].y * window.innerHeight;

    this.targetX = Math.max(0, Math.min(window.innerWidth, screenX));
    this.targetY = Math.max(0, Math.min(window.innerHeight, screenY));

    this.cursorEl.classList.add('visible');
    this.cursorEl.classList.remove('clicking');

    this.holdGesture = null;
    this.navHud.classList.remove('visible');
    this.clearScrollZones();

    const now  = Date.now();
    const dx   = this.cursorX - this.dwellX;
    const dy   = this.cursorY - this.dwellY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > this.DWELL_RADIUS) {
      this.dwellX = this.cursorX;
      this.dwellY = this.cursorY;
      this.dwellStartTime = now;
      this.isDwelling = false;
      this.updateDwellRing(0);
      this.updateDisplay('✊', 'Curseur');
    } else {
      const elapsed  = now - this.dwellStartTime;
      const progress = Math.min(elapsed / this.DWELL_DURATION, 1);

      this.isDwelling = true;
      this.updateDwellRing(progress);

      if (progress < 1) {
        this.updateDisplay('⏳', 'Clic dans ' + Math.ceil((this.DWELL_DURATION - elapsed) / 1000) + 's');
      }

      if (progress >= 1 && (now - this.lastClickTime > this.CLICK_COOLDOWN)) {
        this.lastClickTime = now;
        this.dwellStartTime = now + 9999;
        this.isDwelling = false;
        this.cursorEl.classList.add('clicking');
        this.triggerClick(this.cursorX, this.cursorY);
        this.updateDwellRing(0);
        this.updateDisplay('✅', 'Cliqué !');

        setTimeout(() => {
          this.cursorEl.classList.remove('clicking');
          this.dwellStartTime = Date.now();
          this.dwellX = this.cursorX;
          this.dwellY = this.cursorY;
        }, 500);
      }
    }
  },

  updateDwellRing(progress) {
    let ring = document.getElementById('hand-dwell-ring');
    if (!ring) {
      ring = document.createElement('canvas');
      ring.id = 'hand-dwell-ring';
      ring.width = 50; ring.height = 50;
      ring.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;transform:translate(-50%,-50%);';
      document.body.appendChild(ring);
    }

    ring.style.left = this.cursorX + 'px';
    ring.style.top  = this.cursorY + 'px';

    const ctx = ring.getContext('2d');
    ctx.clearRect(0, 0, 50, 50);

    if (progress > 0 && progress < 1) {
      ring.style.opacity = '1';
      const cx = 25, cy = 25, r = 20;
      const startAngle = -Math.PI / 2;
      const endAngle   = startAngle + (2 * Math.PI * progress);

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, endAngle);
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();
    } else {
      ring.style.opacity = '0';
    }
  },

  handleNoHand() {
    this.cursorEl.classList.remove('visible');
    this.holdGesture = null;
    this.navHud.classList.remove('visible');
    this.clearScrollZones();
    this.updateDisplay('👋', 'Aucune main');
  },

  // ────────────────────────────────────────────────
  // NAVIGATION HUD & SPA ROUTING
  // ────────────────────────────────────────────────

  showNavHUD(count, progress) {
    const page = this.PAGES[count - 1];
    if (!page) return;

    const emojis = { 1: '☝️', 2: '✌️', 3: '🤟', 4: '🖐️' };
    document.getElementById('nav-hud-icon').textContent  = emojis[count];
    document.getElementById('nav-hud-title').textContent = `${page.icon} ${page.name}`;
    document.getElementById('nav-hud-page').textContent  = `Page ${count}`;
    document.getElementById('nav-progress-bar').style.width = `${progress * 100}%`;
    this.navHud.classList.add('visible');
  },

  navigateToPage(count) {
    const page = this.PAGES[count - 1];
    if (!page) return;

    if (window.location.hash === page.hash) {
      this.navHud.classList.remove('visible');
      return;
    }

    window.location.hash = page.hash;
    this.navHud.classList.remove('visible');
  },

  // ────────────────────────────────────────────────
  // CLICK TRIGGER
  // ────────────────────────────────────────────────

  triggerClick(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'hand-click-ripple';
    ripple.style.left = x + 'px';
    ripple.style.top  = y + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    this.cursorEl.style.display = 'none';
    const el = document.elementFromPoint(x, y);
    this.cursorEl.style.display = '';

    if (el) {
      if (el.closest('.hand-control-fab') || el.closest('.hand-webcam-preview') ||
          el.closest('.gesture-guide') || el.closest('.hand-nav-hud')) return;

      el.dispatchEvent(new MouseEvent('click', {
        bubbles: true, cancelable: true,
        clientX: x, clientY: y, view: window,
      }));

      el.style.transition = 'outline 0.15s ease';
      el.style.outline = '2px solid rgba(59,130,246,0.6)';
      el.style.outlineOffset = '2px';
      setTimeout(() => { el.style.outline = ''; el.style.outlineOffset = ''; }, 300);
    }
  },

  // ────────────────────────────────────────────────
  // HELPERS
  // ────────────────────────────────────────────────

  clearScrollZones() {
    document.getElementById('hand-zone-up')?.classList.remove('active');
    document.getElementById('hand-zone-down')?.classList.remove('active');
    document.getElementById('hand-scroll-up')?.classList.remove('visible');
    document.getElementById('hand-scroll-down')?.classList.remove('visible');
  },

  drawHand(lm, w, h) {
    const ctx = this.ctxCanvas;
    const connections = [
      [0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],
      [0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],
      [0,17],[17,18],[18,19],[19,20],[5,9],[9,13],[13,17],
    ];
    ctx.strokeStyle = 'rgba(59,130,246,0.6)';
    ctx.lineWidth = 2;
    for (const [a, b] of connections) {
      ctx.beginPath();
      ctx.moveTo(lm[a].x * w, lm[a].y * h);
      ctx.lineTo(lm[b].x * w, lm[b].y * h);
      ctx.stroke();
    }
    const tips = [4, 8, 12, 16, 20];
    for (let i = 0; i < lm.length; i++) {
      ctx.beginPath();
      ctx.arc(lm[i].x * w, lm[i].y * h, tips.includes(i) ? 4 : 2, 0, Math.PI * 2);
      ctx.fillStyle = tips.includes(i) ? '#3b82f6' : 'rgba(59,130,246,0.6)';
      ctx.fill();
    }
  },

  _animLoop() {
    if (!this.isActive) return;
    this.cursorX += (this.targetX - this.cursorX) * this.SMOOTHING;
    this.cursorY += (this.targetY - this.cursorY) * this.SMOOTHING;
    this.cursorEl.style.left = this.cursorX + 'px';
    this.cursorEl.style.top  = this.cursorY + 'px';
    requestAnimationFrame(this._animLoop);
  },

  updateDisplay(emoji, label) {
    const iconEl = document.getElementById('gesture-icon');
    const nameEl = document.getElementById('gesture-name');
    if (iconEl) iconEl.textContent = emoji;
    if (nameEl) nameEl.textContent = label;
  },

  toggleMinimize() { this.previewEl.classList.toggle('minimized'); },
  showGuide()      { this.guideEl.classList.add('visible'); },
  hideGuide()      { this.guideEl.classList.remove('visible'); },
};
