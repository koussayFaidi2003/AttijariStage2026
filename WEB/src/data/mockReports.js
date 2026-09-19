// =========================================================
// MOCK REPORTS — Report card data
// =========================================================

export const mockReports = [
  {
    id: 1,
    title: 'Daily Network Report',
    period: 'September 18, 2026',
    generated: '2026-09-18T06:00:00Z',
    status: 'ready',
    type: 'daily',
    icon: 'activity',
  },
  {
    id: 2,
    title: 'Weekly Performance Report',
    period: 'Sep 12 — Sep 18, 2026',
    generated: '2026-09-18T08:00:00Z',
    status: 'ready',
    type: 'weekly',
    icon: 'barChart',
  },
  {
    id: 3,
    title: 'Monthly Executive Summary',
    period: 'August 2026',
    generated: '2026-09-01T06:00:00Z',
    status: 'ready',
    type: 'monthly',
    icon: 'fileText',
  },
  {
    id: 4,
    title: 'Availability Report',
    period: 'Last 30 Days',
    generated: '2026-09-18T07:00:00Z',
    status: 'ready',
    type: 'monthly',
    icon: 'checkCircle',
  },
  {
    id: 5,
    title: 'Incident Summary',
    period: 'September 2026',
    generated: '2026-09-18T09:00:00Z',
    status: 'generating',
    type: 'monthly',
    icon: 'alertTriangle',
  },
  {
    id: 6,
    title: 'Network Health Report',
    period: 'Q3 2026',
    generated: '2026-09-15T06:00:00Z',
    status: 'ready',
    type: 'quarterly',
    icon: 'shield',
  },
];

// =========================================================
// MOCK TIMELINE — Event timeline data
// =========================================================

export const mockTimeline = [
  {
    id: 1,
    time: '09:12',
    device: 'AG1FW',
    event: 'CPU utilization increase',
    description: 'CPU usage rose from 45% to 62% following traffic spike on LAN interface',
    severity: 'warning',
  },
  {
    id: 2,
    time: '10:42',
    device: 'AG2FW',
    event: 'Interface port3 down',
    description: 'WIFI interface went operationally down. Admin status remains Up.',
    severity: 'critical',
  },
  {
    id: 3,
    time: '11:03',
    device: 'VPN',
    event: 'Tunnel Siege-AG2 recovered',
    description: 'IPsec tunnel phase 2 re-established after brief interruption',
    severity: 'healthy',
  },
  {
    id: 4,
    time: '11:28',
    device: 'AG2FW',
    event: 'High CPU alert triggered',
    description: 'CPU exceeded 85% threshold. Elevated session count identified as root cause.',
    severity: 'critical',
  },
  {
    id: 5,
    time: '12:20',
    device: 'OSPF',
    event: 'Neighbor state change',
    description: 'OSPF adjacency between SiegeFW and AG1FW briefly transitioned states',
    severity: 'warning',
  },
  {
    id: 6,
    time: '13:15',
    device: 'SiegeFW',
    event: 'Traffic increase detected',
    description: 'WAN interface throughput increased by 23% compared to baseline',
    severity: 'info',
  },
  {
    id: 7,
    time: '14:02',
    device: 'AG2FW',
    event: 'Memory usage high',
    description: 'Memory utilization reached 82%. Session table consuming significant resources.',
    severity: 'critical',
  },
  {
    id: 8,
    time: '14:45',
    device: 'SiegeFW',
    event: 'Firmware update notification',
    description: 'FortiOS 7.4.4 available. Scheduled for next maintenance window.',
    severity: 'info',
  },
];
