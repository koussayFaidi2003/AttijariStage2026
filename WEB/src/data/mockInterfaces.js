// =========================================================
// MOCK INTERFACES — Network interface monitoring data
// =========================================================

export const mockInterfaces = [
  // SiegeFW interfaces
  { device: 'SiegeFW', name: 'port1', alias: 'WAN', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '245.3 Mbps', outTraffic: '189.7 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'SiegeFW', name: 'port2', alias: 'LAN', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '312.8 Mbps', outTraffic: '278.4 Mbps', inErrors: 0, outErrors: 0, inDiscards: 2, outDiscards: 0, status: 'healthy' },
  { device: 'SiegeFW', name: 'port3', alias: 'DMZ', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '45.2 Mbps', outTraffic: '38.6 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'SiegeFW', name: 'port4', alias: 'MGMT', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '1.2 Mbps', outTraffic: '0.8 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'SiegeFW', name: 'vpn-ag1', alias: 'VPN-AG1', adminStatus: 'Up', operStatus: 'Up', speed: 'N/A', inTraffic: '78.4 Mbps', outTraffic: '65.2 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'SiegeFW', name: 'vpn-ag2', alias: 'VPN-AG2', adminStatus: 'Up', operStatus: 'Up', speed: 'N/A', inTraffic: '92.1 Mbps', outTraffic: '84.3 Mbps', inErrors: 3, outErrors: 0, inDiscards: 1, outDiscards: 0, status: 'warning' },
  // AG1FW interfaces
  { device: 'AG1FW', name: 'port1', alias: 'WAN', adminStatus: 'Up', operStatus: 'Up', speed: '100 Mbps', inTraffic: '67.4 Mbps', outTraffic: '52.8 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'AG1FW', name: 'port2', alias: 'LAN', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '125.6 Mbps', outTraffic: '98.3 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'AG1FW', name: 'port3', alias: 'GUEST', adminStatus: 'Up', operStatus: 'Up', speed: '100 Mbps', inTraffic: '12.4 Mbps', outTraffic: '8.7 Mbps', inErrors: 14, outErrors: 3, inDiscards: 8, outDiscards: 2, status: 'warning' },
  { device: 'AG1FW', name: 'vpn-siege', alias: 'VPN-SIEGE', adminStatus: 'Up', operStatus: 'Up', speed: 'N/A', inTraffic: '65.2 Mbps', outTraffic: '78.4 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  // AG2FW interfaces
  { device: 'AG2FW', name: 'port1', alias: 'WAN', adminStatus: 'Up', operStatus: 'Up', speed: '100 Mbps', inTraffic: '89.2 Mbps', outTraffic: '76.5 Mbps', inErrors: 2, outErrors: 0, inDiscards: 1, outDiscards: 0, status: 'warning' },
  { device: 'AG2FW', name: 'port2', alias: 'LAN', adminStatus: 'Up', operStatus: 'Up', speed: '1 Gbps', inTraffic: '178.3 Mbps', outTraffic: '145.7 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
  { device: 'AG2FW', name: 'port3', alias: 'WIFI', adminStatus: 'Up', operStatus: 'Down', speed: '100 Mbps', inTraffic: '0 Mbps', outTraffic: '0 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'critical' },
  { device: 'AG2FW', name: 'port4', alias: 'BACKUP', adminStatus: 'Down', operStatus: 'Down', speed: '100 Mbps', inTraffic: '0 Mbps', outTraffic: '0 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'offline' },
  { device: 'AG2FW', name: 'vpn-siege', alias: 'VPN-SIEGE', adminStatus: 'Up', operStatus: 'Up', speed: 'N/A', inTraffic: '84.3 Mbps', outTraffic: '92.1 Mbps', inErrors: 0, outErrors: 0, inDiscards: 0, outDiscards: 0, status: 'healthy' },
];
