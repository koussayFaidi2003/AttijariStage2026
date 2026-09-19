// =========================================================
// NETWORK CANVAS — Interactive HTML5 Canvas Topology Engine
// =========================================================

import { mockDevices } from '../data/mockDevices.js';
import { mockVPN } from '../data/mockVPN.js';

export function createNetworkCanvas(canvasEl, tooltipEl, { onDeviceClick, onLinkClick }) {
  if (!canvasEl) return null;

  const ctx = canvasEl.getContext('2d');
  let animationId = null;
  let hoveredNode = null;
  let hoveredLink = null;
  let width = 0;
  let height = 0;

  // Flowing particles along links
  const particles = [];
  const MAX_PARTICLES_PER_LINK = 5;

  // Nodes definition
  const nodes = [
    {
      id: 'internet',
      name: 'Internet / WAN Cloud',
      role: 'TRANSIT',
      type: 'cloud',
      ip: 'Global WAN',
      status: 'healthy',
      cpu: 0,
      memory: 0,
      radius: 34,
      relX: 0.50,
      relY: 0.12,
    },
    {
      id: 'siegefw',
      name: 'SiegeFW',
      role: 'CENTRAL HUB',
      type: 'hub',
      ip: '192.168.245.1',
      status: 'healthy',
      cpu: 34,
      memory: 58,
      radius: 46,
      relX: 0.50,
      relY: 0.42,
    },
    {
      id: 'ag1fw',
      name: 'AG1FW',
      role: 'BRANCH 1 (SPOKE)',
      type: 'spoke',
      ip: '192.168.245.2',
      status: 'healthy',
      cpu: 62,
      memory: 71,
      radius: 40,
      relX: 0.24,
      relY: 0.78,
    },
    {
      id: 'ag2fw',
      name: 'AG2FW',
      role: 'BRANCH 2 (SPOKE)',
      type: 'spoke',
      ip: '192.168.245.3',
      status: 'critical',
      cpu: 87,
      memory: 82,
      radius: 40,
      relX: 0.76,
      relY: 0.78,
    }
  ];

  // Links definition
  const links = [
    {
      id: 'link-siege-ag1',
      source: 'siegefw',
      target: 'ag1fw',
      label: 'IPsec Tunnel & OSPF',
      type: 'vpn',
      status: 'healthy',
      latency: '8 ms',
      loss: '0.0%',
      throughput: '143.6 Mbps',
      color: '#10b981',
      speed: 0.006,
    },
    {
      id: 'link-siege-ag2',
      source: 'siegefw',
      target: 'ag2fw',
      label: 'IPsec Tunnel & OSPF',
      type: 'vpn',
      status: 'warning',
      latency: '45 ms',
      loss: '1.2%',
      throughput: '176.4 Mbps',
      color: '#f59e0b',
      speed: 0.005,
    },
    {
      id: 'link-wan-siege',
      source: 'internet',
      target: 'siegefw',
      label: 'Hub WAN Uplink',
      type: 'wan',
      status: 'healthy',
      latency: '3 ms',
      loss: '0.0%',
      throughput: '435.0 Mbps',
      color: '#3b82f6',
      speed: 0.008,
    },
    {
      id: 'link-wan-ag1',
      source: 'internet',
      target: 'ag1fw',
      label: 'Branch 1 DIA',
      type: 'wan',
      status: 'healthy',
      latency: '6 ms',
      loss: '0.0%',
      throughput: '120.2 Mbps',
      color: '#06b6d4',
      speed: 0.005,
    },
    {
      id: 'link-wan-ag2',
      source: 'internet',
      target: 'ag2fw',
      label: 'Branch 2 DIA',
      type: 'wan',
      status: 'warning',
      latency: '22 ms',
      loss: '0.8%',
      throughput: '165.7 Mbps',
      color: '#f59e0b',
      speed: 0.005,
    }
  ];

  // Initialize particle pool for links
  links.forEach(l => {
    for (let i = 0; i < MAX_PARTICLES_PER_LINK; i++) {
      particles.push({
        linkId: l.id,
        progress: (i / MAX_PARTICLES_PER_LINK) + Math.random() * 0.1,
        speed: l.speed * (0.8 + Math.random() * 0.4),
        color: l.color,
      });
    }
  });

  // Resize handler
  function handleResize() {
    const rect = canvasEl.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = rect.width;
    height = Math.max(rect.height, 500);

    canvasEl.width = width * dpr;
    canvasEl.height = height * dpr;
    canvasEl.style.width = `${width}px`;
    canvasEl.style.height = `${height}px`;

    ctx.scale(dpr, dpr);
  }

  handleResize();
  window.addEventListener('resize', handleResize);

  // Position helper
  function getNodePos(node) {
    return {
      x: node.relX * width,
      y: node.relY * height,
    };
  }

  // Draw background grid
  function drawGrid() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    const step = 40;

    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  // Distance from point to line segment
  function distToSegment(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
  }

  let tick = 0;

  // Main Render Loop
  function render() {
    tick += 0.02;
    ctx.clearRect(0, 0, width, height);

    drawGrid();

    // 1. Draw Links
    links.forEach(link => {
      const srcNode = nodes.find(n => n.id === link.source);
      const tgtNode = nodes.find(n => n.id === link.target);
      if (!srcNode || !tgtNode) return;

      const p1 = getNodePos(srcNode);
      const p2 = getNodePos(tgtNode);

      const isHovered = hoveredLink === link;

      // Link line
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      if (link.type === 'vpn') {
        ctx.setLineDash([6, 6]);
      } else {
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = isHovered ? '#ffffff' : (link.color || 'rgba(59, 130, 246, 0.4)');
      ctx.lineWidth = isHovered ? 3.5 : (link.type === 'vpn' ? 2.5 : 1.5);
      ctx.shadowBlur = isHovered ? 12 : 6;
      ctx.shadowColor = link.color;
      ctx.stroke();
      ctx.restore();

      // Link midpoint label
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;

      ctx.save();
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Badge pill
      const text = `${link.label} (${link.latency})`;
      const textWidth = ctx.measureText(text).width + 16;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = link.color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(midX - textWidth / 2, midY - 11, textWidth, 22, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isHovered ? '#ffffff' : '#cbd5e1';
      ctx.fillText(text, midX, midY);
      ctx.restore();
    });

    // 2. Draw Moving Flow Particles
    particles.forEach(pt => {
      const link = links.find(l => l.id === pt.linkId);
      if (!link) return;

      const srcNode = nodes.find(n => n.id === link.source);
      const tgtNode = nodes.find(n => n.id === link.target);
      if (!srcNode || !tgtNode) return;

      const p1 = getNodePos(srcNode);
      const p2 = getNodePos(tgtNode);

      pt.progress += pt.speed;
      if (pt.progress > 1) pt.progress = 0;

      const curX = p1.x + (p2.x - p1.x) * pt.progress;
      const curY = p1.y + (p2.y - p1.y) * pt.progress;

      ctx.save();
      ctx.beginPath();
      ctx.arc(curX, curY, 3, 0, Math.PI * 2);
      ctx.fillStyle = pt.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = pt.color;
      ctx.fill();
      ctx.restore();
    });

    // 3. Draw Nodes
    nodes.forEach(node => {
      const pos = getNodePos(node);
      const isHovered = hoveredNode === node;

      const statusColor =
        node.status === 'healthy' ? '#10b981' :
        node.status === 'warning' ? '#f59e0b' :
        node.status === 'critical' ? '#ef4444' : '#3b82f6';

      // Outer animated pulse ring
      const pulseRadius = node.radius + 6 + Math.sin(tick * 3) * 3;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `${statusColor}44`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Halo glow on hover
      if (isHovered) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, node.radius + 14, 0, Math.PI * 2);
        ctx.fillStyle = `${statusColor}22`;
        ctx.fill();
      }

      // Outer node border
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(26, 32, 53, 0.95)';
      ctx.shadowBlur = isHovered ? 20 : 12;
      ctx.shadowColor = statusColor;
      ctx.fill();

      ctx.lineWidth = isHovered ? 3 : 2;
      ctx.strokeStyle = statusColor;
      ctx.stroke();
      ctx.restore();

      // Node Icon / Visual Symbol
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = node.type === 'cloud' ? '20px Inter, sans-serif' : '15px Inter, sans-serif';
      ctx.fillStyle = '#ffffff';

      if (node.type === 'cloud') {
        ctx.fillText('☁', pos.x, pos.y);
      } else {
        // Draw miniature FortiGate badge
        ctx.fillText(node.type === 'hub' ? 'HUB' : 'FW', pos.x, pos.y - 2);
      }
      ctx.restore();

      // Node Labels below
      ctx.save();
      ctx.textAlign = 'center';

      // Title
      ctx.font = '600 13px Inter, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(node.name, pos.x, pos.y + node.radius + 18);

      // Subtitle (IP & Role)
      ctx.font = '500 11px Inter, sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${node.ip} • ${node.role}`, pos.x, pos.y + node.radius + 34);

      // Status Pill
      if (node.type !== 'cloud') {
        const cpuText = `CPU: ${node.cpu}%`;
        ctx.font = '600 10px Inter, sans-serif';
        const pillWidth = ctx.measureText(cpuText).width + 12;
        ctx.fillStyle = `${statusColor}22`;
        ctx.strokeStyle = statusColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pos.x - pillWidth / 2, pos.y + node.radius + 40, pillWidth, 18, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = statusColor;
        ctx.fillText(cpuText, pos.x, pos.y + node.radius + 53);
      }
      ctx.restore();
    });

    animationId = requestAnimationFrame(render);
  }

  render();

  // Mouse Move Interaction (Hover detection & tooltips)
  function handleMouseMove(e) {
    const rect = canvasEl.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Check node hover
    hoveredNode = null;
    for (const node of nodes) {
      const pos = getNodePos(node);
      const dist = Math.hypot(mouseX - pos.x, mouseY - pos.y);
      if (dist <= node.radius + 8) {
        hoveredNode = node;
        break;
      }
    }

    // Check link hover if not on node
    hoveredLink = null;
    if (!hoveredNode) {
      for (const link of links) {
        const srcNode = nodes.find(n => n.id === link.source);
        const tgtNode = nodes.find(n => n.id === link.target);
        if (srcNode && tgtNode) {
          const p1 = getNodePos(srcNode);
          const p2 = getNodePos(tgtNode);
          const d = distToSegment(mouseX, mouseY, p1.x, p1.y, p2.x, p2.y);
          if (d < 16) {
            hoveredLink = link;
            break;
          }
        }
      }
    }

    // Update cursor
    canvasEl.style.cursor = (hoveredNode || hoveredLink) ? 'pointer' : 'default';

    // Tooltip update
    if (tooltipEl) {
      if (hoveredNode && hoveredNode.type !== 'cloud') {
        tooltipEl.innerHTML = `
          <div class="topology-tooltip-name" style="display: flex; justify-content: space-between; align-items: center;">
            <span>${hoveredNode.name}</span>
            <span class="badge badge-${hoveredNode.status}" style="font-size: 9px;">${hoveredNode.status}</span>
          </div>
          <div class="topology-tooltip-info">
            <div class="topology-tooltip-row"><span>IP Address:</span><strong>${hoveredNode.ip}</strong></div>
            <div class="topology-tooltip-row"><span>Role:</span><strong>${hoveredNode.role}</strong></div>
            <div class="topology-tooltip-row"><span>CPU Usage:</span><strong>${hoveredNode.cpu}%</strong></div>
            <div class="topology-tooltip-row"><span>Memory:</span><strong>${hoveredNode.memory}%</strong></div>
            <div class="topology-tooltip-row"><span>Firmware:</span><strong>FortiOS 7.4.3</strong></div>
          </div>
          <div style="font-size: 10px; color: var(--color-primary); margin-top: 6px; font-weight: 600;">
            Click to open node inspection drawer &rarr;
          </div>
        `;
        tooltipEl.style.left = `${mouseX + 16}px`;
        tooltipEl.style.top = `${mouseY + 16}px`;
        tooltipEl.classList.add('visible');
      } else if (hoveredLink) {
        tooltipEl.innerHTML = `
          <div class="topology-tooltip-name" style="display: flex; justify-content: space-between; align-items: center;">
            <span>${hoveredLink.label}</span>
            <span class="badge badge-${hoveredLink.status}" style="font-size: 9px;">${hoveredLink.status}</span>
          </div>
          <div class="topology-tooltip-info">
            <div class="topology-tooltip-row"><span>Link Type:</span><strong>${hoveredLink.type.toUpperCase()}</strong></div>
            <div class="topology-tooltip-row"><span>Latency:</span><strong>${hoveredLink.latency}</strong></div>
            <div class="topology-tooltip-row"><span>Packet Loss:</span><strong>${hoveredLink.loss}</strong></div>
            <div class="topology-tooltip-row"><span>Current Flow:</span><strong>${hoveredLink.throughput}</strong></div>
          </div>
          <div style="font-size: 10px; color: var(--color-primary); margin-top: 6px; font-weight: 600;">
            Click to inspect link diagnostics &rarr;
          </div>
        `;
        tooltipEl.style.left = `${mouseX + 16}px`;
        tooltipEl.style.top = `${mouseY + 16}px`;
        tooltipEl.classList.add('visible');
      } else {
        tooltipEl.classList.remove('visible');
      }
    }
  }

  function handleMouseLeave() {
    hoveredNode = null;
    hoveredLink = null;
    if (tooltipEl) tooltipEl.classList.remove('visible');
  }

  // Click Handler
  function handleClick() {
    if (hoveredNode && hoveredNode.type !== 'cloud') {
      const dev = mockDevices.find(d => d.id === hoveredNode.id) || hoveredNode;
      if (onDeviceClick) onDeviceClick(dev);
    } else if (hoveredLink) {
      if (onLinkClick) onLinkClick(hoveredLink);
    }
  }

  canvasEl.addEventListener('mousemove', handleMouseMove);
  canvasEl.addEventListener('mouseleave', handleMouseLeave);
  canvasEl.addEventListener('click', handleClick);

  // Return destroy / cleanup function
  return {
    destroy: () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('mousemove', handleMouseMove);
      canvasEl.removeEventListener('mouseleave', handleMouseLeave);
      canvasEl.removeEventListener('click', handleClick);
    }
  };
}
