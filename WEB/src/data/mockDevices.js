// =========================================================
// MOCK DEVICES — FortiGate device data
// =========================================================

export const mockDevices = [
  {
    id: 'siegefw',
    name: 'SiegeFW',
    type: 'FortiGate',
    role: 'HUB',
    ip: '192.168.245.1',
    location: 'Siège — Central Site',
    status: 'healthy',
    cpu: 34,
    memory: 58,
    uptime: 2592000, // 30 days
    firmware: 'FortiOS 7.4.3',
    serial: 'FG100F2024000101',
    model: 'FortiGate-100F',
    sessions: 12840,
    interfaces: {
      total: 10,
      up: 9,
      down: 1
    },
    vpnTunnels: {
      total: 2,
      up: 2,
      down: 0
    },
    ospfNeighbors: 2,
    lastSeen: new Date().toISOString(),
  },
  {
    id: 'ag1fw',
    name: 'AG1FW',
    type: 'FortiGate',
    role: 'SPOKE',
    ip: '192.168.245.2',
    location: 'Agence 1 — Agency 1',
    status: 'warning',
    cpu: 62,
    memory: 71,
    uptime: 1728000, // 20 days
    firmware: 'FortiOS 7.4.3',
    serial: 'FG60F2024000201',
    model: 'FortiGate-60F',
    sessions: 4210,
    interfaces: {
      total: 8,
      up: 7,
      down: 1
    },
    vpnTunnels: {
      total: 1,
      up: 1,
      down: 0
    },
    ospfNeighbors: 1,
    lastSeen: new Date().toISOString(),
  },
  {
    id: 'ag2fw',
    name: 'AG2FW',
    type: 'FortiGate',
    role: 'SPOKE',
    ip: '192.168.245.3',
    location: 'Agence 2 — Agency 2',
    status: 'critical',
    cpu: 87,
    memory: 82,
    uptime: 864000, // 10 days
    firmware: 'FortiOS 7.4.3',
    serial: 'FG60F2024000301',
    model: 'FortiGate-60F',
    sessions: 6820,
    interfaces: {
      total: 8,
      up: 6,
      down: 2
    },
    vpnTunnels: {
      total: 1,
      up: 1,
      down: 0
    },
    ospfNeighbors: 1,
    lastSeen: new Date().toISOString(),
  },
];

export function getDeviceById(id) {
  return mockDevices.find(d => d.id === id);
}

export function getDeviceStatusCounts() {
  const counts = { healthy: 0, warning: 0, critical: 0, offline: 0 };
  mockDevices.forEach(d => counts[d.status]++);
  return counts;
}
