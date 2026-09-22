// =========================================================
// NETWORK CANVAS — Interactive HTML5 Canvas Topology Engine
// =========================================================

import { mockDevices } from '../data/mockDevices.js';
import { mockVPN } from '../data/mockVPN.js';
import gns3Data from '../data/stage_gns3.json';

export function createNetworkCanvas(canvasEl, tooltipEl, { onDeviceClick, onLinkClick }) {
  if (!canvasEl) return null;

  const ctx = canvasEl.getContext('2d');
  let animationId = null;
  let hoveredNode = null;
  let hoveredLink = null;
  let width = 0;
  let height = 0;

  const particles = [];
  const MAX_PARTICLES_PER_LINK = 5;

  const nodes = [];
  const links = [];

  // Zoom and Pan state
  let scale = 1;
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;

  function loadGNS3Topology() {
    const rawNodes = gns3Data.topology.nodes || [];
    const rawLinks = gns3Data.topology.links || [];

    // Find min and max coordinates for normalization
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    rawNodes.forEach(rn => {
      if (rn.x < minX) minX = rn.x;
      if (rn.x > maxX) maxX = rn.x;
      if (rn.y < minY) minY = rn.y;
      if (rn.y > maxY) maxY = rn.y;
    });

    const padding = 150;
    const widthR = (maxX - minX) + padding * 2 || 1;
    const heightR = (maxY - minY) + padding * 2 || 1;

    rawNodes.forEach(rn => {
      const relX = ((rn.x - minX + padding) / widthR);
      const relY = ((rn.y - minY + padding) / heightR);
      
      const isHub = rn.name.toLowerCase().includes('siege') || rn.name.toLowerCase().includes('hub');
      const isSpoke = rn.name.toLowerCase().includes('ag') || rn.name.toLowerCase().includes('fw');
      
      let type = 'spoke';
      let radius = 24;
      if (isHub) {
        type = 'hub';
        radius = 32;
      } else if (!isSpoke) {
        type = 'router';
        radius = 20;
      }

      const cpu = Math.floor(Math.random() * 40) + 15;
      nodes.push({
        id: rn.node_id,
        name: rn.name,
        role: type === 'hub' ? 'CENTRAL HUB' : type === 'spoke' ? 'BRANCH' : 'ROUTER',
        type: type,
        ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        status: cpu > 50 ? 'warning' : 'healthy',
        cpu: cpu,
        memory: Math.floor(Math.random() * 50) + 30,
        radius: radius,
        relX: relX,
        relY: relY,
        serial: rn.node_id.substring(0, 12).toUpperCase(),
        firmware: rn.node_type === 'dynamips' ? 'IOS 12.4' : 'FortiOS 7.4',
        uptime: 86400 * (1 + Math.random() * 30),
        sessions: Math.floor(Math.random() * 2000),
        interfaces: [],
        ospfNeighbors: [],
        vpnTunnels: [],
        alerts: []
      });
    });

    rawLinks.forEach((rl, idx) => {
      if (!rl.nodes || rl.nodes.length < 2) return;
      
      const nodeA = nodes.find(n => n.id === rl.nodes[0].node_id);
      const nodeB = nodes.find(n => n.id === rl.nodes[1].node_id);
      if (!nodeA || !nodeB) return;

      const portA = rl.nodes[0].label?.text || `Port${rl.nodes[0].port_number}`;
      const portB = rl.nodes[1].label?.text || `Port${rl.nodes[1].port_number}`;

      // Populate interface A
      nodeA.interfaces.push({
        name: portA,
        alias: `Link to ${nodeB.name}`,
        status: 'healthy',
        operStatus: 'up',
        speed: '1 Gbps',
        inTraffic: Math.floor(Math.random() * 50) + ' Mbps',
        outTraffic: Math.floor(Math.random() * 50) + ' Mbps'
      });

      // Populate interface B
      nodeB.interfaces.push({
        name: portB,
        alias: `Link to ${nodeA.name}`,
        status: 'healthy',
        operStatus: 'up',
        speed: '1 Gbps',
        inTraffic: Math.floor(Math.random() * 50) + ' Mbps',
        outTraffic: Math.floor(Math.random() * 50) + ' Mbps'
      });

      const isVPN = idx % 4 === 0;

      if (isVPN) {
        nodeA.vpnTunnels.push({
          name: `VPN-to-${nodeB.name}`,
          destinationIP: nodeB.ip,
          status: 'healthy',
          phase1: 'up',
          latency: Math.floor(Math.random() * 15 + 2),
          inTraffic: Math.floor(Math.random() * 100) + ' Mbps'
        });
        nodeB.vpnTunnels.push({
          name: `VPN-to-${nodeA.name}`,
          destinationIP: nodeA.ip,
          status: 'healthy',
          phase1: 'up',
          latency: Math.floor(Math.random() * 15 + 2),
          inTraffic: Math.floor(Math.random() * 100) + ' Mbps'
        });
      }

      // Populate OSPF (if both are routers/hubs)
      if ((nodeA.type === 'router' || nodeA.type === 'hub') && (nodeB.type === 'router' || nodeB.type === 'hub')) {
        nodeA.ospfNeighbors.push({
          neighborId: nodeB.ip,
          interface: portA,
          state: 'FULL',
          deadTime: '00:00:' + (Math.floor(Math.random() * 30) + 10)
        });
        nodeB.ospfNeighbors.push({
          neighborId: nodeA.ip,
          interface: portB,
          state: 'FULL',
          deadTime: '00:00:' + (Math.floor(Math.random() * 30) + 10)
        });
      }

      links.push({
        id: rl.link_id,
        source: rl.nodes[0].node_id,
        target: rl.nodes[1].node_id,
        label: isVPN ? 'IPsec Tunnel' : 'Physical Link',
        type: isVPN ? 'vpn' : 'wan',
        status: 'healthy',
        latency: Math.floor(Math.random() * 15 + 2) + ' ms',
        loss: '0.0%',
        throughput: Math.floor(Math.random() * 300 + 50) + ' Mbps',
        color: isVPN ? '#10b981' : '#3b82f6',
        speed: 0.004 + (Math.random() * 0.005)
      });
    });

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
  }

  loadGNS3Topology();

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

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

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
    });

    // 2. Draw Moving Flow Particles
    if (localStorage.getItem('showParticles') !== 'false') {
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
    }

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
      ctx.font = node.type === 'cloud' ? '14px Inter, sans-serif' : '11px Inter, sans-serif';
      ctx.fillStyle = '#ffffff';

      if (node.type === 'cloud') {
        ctx.fillText('☁', pos.x, pos.y);
      } else if (node.type === 'router') {
        ctx.fillText('RT', pos.x, pos.y - 2);
      } else {
        // Draw miniature FortiGate badge
        ctx.fillText(node.type === 'hub' ? 'HUB' : 'FW', pos.x, pos.y - 2);
      }
      ctx.restore();

      // Node Labels below
      ctx.save();
      ctx.textAlign = 'center';

      // Title
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(node.name, pos.x, pos.y + node.radius + 12);

      // Subtitle (IP & Role)
      ctx.font = '500 9px Inter, sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${node.ip} • ${node.role}`, pos.x, pos.y + node.radius + 24);

      // Status Pill
      if (node.type !== 'cloud') {
        const cpuText = `CPU: ${node.cpu}%`;
        ctx.font = '600 8px Inter, sans-serif';
        const pillWidth = ctx.measureText(cpuText).width + 8;
        ctx.fillStyle = `${statusColor}22`;
        ctx.strokeStyle = statusColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(pos.x - pillWidth / 2, pos.y + node.radius + 28, pillWidth, 14, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = statusColor;
        ctx.fillText(cpuText, pos.x, pos.y + node.radius + 37);
      }
      ctx.restore();
    });

    ctx.restore();

    animationId = requestAnimationFrame(render);
  }

  render();

  // Mouse Move Interaction (Hover detection & tooltips)
  function handleMouseMove(e) {
    const rect = canvasEl.getBoundingClientRect();
    const rawMouseX = e.clientX - rect.left;
    const rawMouseY = e.clientY - rect.top;
    
    if (isDragging) {
      offsetX = rawMouseX - dragStartX;
      offsetY = rawMouseY - dragStartY;
      canvasEl.style.cursor = 'grabbing';
      return;
    }

    const mouseX = (rawMouseX - offsetX) / scale;
    const mouseY = (rawMouseY - offsetY) / scale;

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
    canvasEl.style.cursor = (hoveredNode || hoveredLink) ? 'pointer' : 'grab';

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
        tooltipEl.style.left = `${rawMouseX + 16}px`;
        tooltipEl.style.top = `${rawMouseY + 16}px`;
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
        tooltipEl.style.left = `${rawMouseX + 16}px`;
        tooltipEl.style.top = `${rawMouseY + 16}px`;
        tooltipEl.classList.add('visible');
      } else {
        tooltipEl.classList.remove('visible');
      }
    }
  }

  function handleMouseLeave() {
    hoveredNode = null;
    hoveredLink = null;
    isDragging = false;
    if (tooltipEl) tooltipEl.classList.remove('visible');
  }

  function handleMouseDown(e) {
    const rect = canvasEl.getBoundingClientRect();
    dragStartX = e.clientX - rect.left - offsetX;
    dragStartY = e.clientY - rect.top - offsetY;
    isDragging = true;
    canvasEl.style.cursor = 'grabbing';
  }

  function handleMouseUp() {
    isDragging = false;
    canvasEl.style.cursor = (hoveredNode || hoveredLink) ? 'pointer' : 'grab';
  }

  function handleWheel(e) {
    e.preventDefault();
    const rect = canvasEl.getBoundingClientRect();
    const rawMouseX = e.clientX - rect.left;
    const rawMouseY = e.clientY - rect.top;

    const mouseXBefore = (rawMouseX - offsetX) / scale;
    const mouseYBefore = (rawMouseY - offsetY) / scale;

    const zoomFactor = 1.1;
    if (e.deltaY < 0) {
      scale *= zoomFactor;
    } else {
      scale /= zoomFactor;
    }
    scale = Math.min(Math.max(0.2, scale), 4); // constrain scale between 0.2x and 4x

    offsetX = rawMouseX - mouseXBefore * scale;
    offsetY = rawMouseY - mouseYBefore * scale;
  }

  // Click Handler
  function handleClick(e) {
    // Prevent click if we were dragging
    if (isDragging) return;
    
    if (hoveredNode && hoveredNode.type !== 'cloud') {
      const dev = mockDevices.find(d => d.id === hoveredNode.id) || hoveredNode;
      if (onDeviceClick) onDeviceClick(dev);
    } else if (hoveredLink) {
      if (onLinkClick) onLinkClick(hoveredLink);
    }
  }

  canvasEl.addEventListener('mousemove', handleMouseMove);
  canvasEl.addEventListener('mouseleave', handleMouseLeave);
  canvasEl.addEventListener('mousedown', handleMouseDown);
  canvasEl.addEventListener('mouseup', handleMouseUp);
  canvasEl.addEventListener('wheel', handleWheel, { passive: false });
  canvasEl.addEventListener('click', handleClick);

  // Return destroy / cleanup function
  return {
    destroy: () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('mousemove', handleMouseMove);
      canvasEl.removeEventListener('mouseleave', handleMouseLeave);
      canvasEl.removeEventListener('mousedown', handleMouseDown);
      canvasEl.removeEventListener('mouseup', handleMouseUp);
      canvasEl.removeEventListener('wheel', handleWheel);
      canvasEl.removeEventListener('click', handleClick);
    }
  };
}
