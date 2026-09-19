// =========================================================
// MOCK ALERTS — Attention items & alert data
// =========================================================

export const mockAlerts = [
  {
    id: 1,
    severity: 'critical',
    device: 'AG2FW',
    deviceId: 'ag2fw',
    title: 'High CPU utilization',
    message: 'CPU usage has exceeded 85% threshold for over 15 minutes. High session count and policy processing contributing to elevated load.',
    time: new Date(Date.now() - 2 * 60000).toISOString(),
    category: 'performance',
    acknowledged: false,
  },
  {
    id: 2,
    severity: 'warning',
    device: 'AG1FW',
    deviceId: 'ag1fw',
    title: 'Interface degradation',
    message: 'Interface port3 experiencing intermittent packet loss (2.4%). Possible physical layer issue or link saturation.',
    time: new Date(Date.now() - 15 * 60000).toISOString(),
    category: 'interface',
    acknowledged: false,
  },
  {
    id: 3,
    severity: 'warning',
    device: 'VPN',
    deviceId: 'siegefw',
    title: 'VPN performance degradation',
    message: 'IPsec tunnel Siege-AG2 latency increased to 45ms (baseline: 12ms). Possible network congestion on WAN link.',
    time: new Date(Date.now() - 32 * 60000).toISOString(),
    category: 'vpn',
    acknowledged: false,
  },
  {
    id: 4,
    severity: 'warning',
    device: 'OSPF',
    deviceId: 'ag1fw',
    title: 'Neighbor state change',
    message: 'OSPF neighbor 192.168.245.1 transitioned from Full to Loading state briefly. Adjacency re-established within 8 seconds.',
    time: new Date(Date.now() - 60 * 60000).toISOString(),
    category: 'ospf',
    acknowledged: true,
  },
  {
    id: 5,
    severity: 'info',
    device: 'SiegeFW',
    deviceId: 'siegefw',
    title: 'Firmware update available',
    message: 'FortiOS 7.4.4 build 2662 is available for download. Review release notes before scheduling maintenance window.',
    time: new Date(Date.now() - 120 * 60000).toISOString(),
    category: 'system',
    acknowledged: true,
  },
  {
    id: 6,
    severity: 'critical',
    device: 'AG2FW',
    deviceId: 'ag2fw',
    title: 'Memory utilization high',
    message: 'Memory usage at 82%. Consider reviewing active sessions and policy configurations to reduce memory footprint.',
    time: new Date(Date.now() - 5 * 60000).toISOString(),
    category: 'performance',
    acknowledged: false,
  },
];

export function getAlertsBySeverity(severity) {
  return mockAlerts.filter(a => a.severity === severity);
}

export function getUnacknowledgedAlerts() {
  return mockAlerts.filter(a => !a.acknowledged);
}

export function getAlertCountBySeverity() {
  const counts = { critical: 0, warning: 0, info: 0 };
  mockAlerts.forEach(a => counts[a.severity]++);
  return counts;
}
