// =========================================================
// ROLE CONFIG — Role-based content prioritization
// =========================================================

export const ROLES = {
  NETWORK_MANAGER: {
    id: 'network_manager',
    label: 'Network Manager',
    kpiPriority: ['networkHealth', 'availability', 'vpnTunnels', 'ospfNeighbors', 'performance', 'activeDevices', 'criticalAlerts', 'security'],
    newsPriority: ['Network', 'Infrastructure', 'Technology', 'Telecom', 'Cloud', 'Cybersecurity', 'AI'],
    alertFocus: ['network', 'interface', 'vpn', 'ospf'],
    dashboardFocus: 'network',
    description: 'Network operations & infrastructure monitoring',
  },
  SECURITY_MANAGER: {
    id: 'security_manager',
    label: 'Security Manager',
    kpiPriority: ['security', 'criticalAlerts', 'vpnTunnels', 'networkHealth', 'performance', 'availability', 'activeDevices', 'ospfNeighbors'],
    newsPriority: ['Cybersecurity', 'Network', 'Technology', 'Cloud', 'AI', 'Infrastructure', 'Telecom'],
    alertFocus: ['security', 'vpn', 'firewall', 'threat'],
    dashboardFocus: 'security',
    description: 'Security posture & threat monitoring',
  },
  INFRA_MANAGER: {
    id: 'infra_manager',
    label: 'Infrastructure Manager',
    kpiPriority: ['availability', 'activeDevices', 'performance', 'networkHealth', 'vpnTunnels', 'security', 'ospfNeighbors', 'criticalAlerts'],
    newsPriority: ['Infrastructure', 'Cloud', 'Technology', 'Network', 'AI', 'Telecom', 'Cybersecurity'],
    alertFocus: ['infrastructure', 'system', 'availability', 'performance'],
    dashboardFocus: 'infrastructure',
    description: 'Infrastructure systems & availability management',
  },
  EXECUTIVE: {
    id: 'executive',
    label: 'Executive',
    kpiPriority: ['networkHealth', 'security', 'availability', 'criticalAlerts', 'performance', 'activeDevices', 'vpnTunnels', 'ospfNeighbors'],
    newsPriority: ['Technology', 'Cybersecurity', 'AI', 'Cloud', 'Network', 'Infrastructure', 'Telecom'],
    alertFocus: ['critical', 'security', 'availability'],
    dashboardFocus: 'executive',
    description: 'Strategic oversight & executive intelligence',
  },
};

export function getRoleConfig(roleId) {
  return Object.values(ROLES).find(r => r.id === roleId) || ROLES.NETWORK_MANAGER;
}

export function prioritizeByRole(items, roleConfig, categoryKey = 'category') {
  const priority = roleConfig.newsPriority || [];
  return [...items].sort((a, b) => {
    const aIdx = priority.indexOf(a[categoryKey]);
    const bIdx = priority.indexOf(b[categoryKey]);
    const aPri = aIdx === -1 ? 999 : aIdx;
    const bPri = bIdx === -1 ? 999 : bIdx;
    return aPri - bPri;
  });
}
