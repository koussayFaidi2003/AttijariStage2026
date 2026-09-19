// =========================================================
// STATE — Global Application State
// =========================================================

const listeners = new Map();

const state = {
  isAuthenticated: false,
  currentUser: null,
  sidebarCollapsed: false,
  sidebarMobileOpen: false,
  currentRoute: '#/login',
  notifications: [
    { id: 1, type: 'critical', text: 'AG2FW CPU utilization exceeded 85%', time: '2 min ago', read: false },
    { id: 2, type: 'warning', text: 'AG1FW interface port3 experiencing packet loss', time: '15 min ago', read: false },
    { id: 3, type: 'info', text: 'VPN tunnel Siege-AG2 recovered', time: '32 min ago', read: true },
    { id: 4, type: 'warning', text: 'OSPF neighbor state change detected', time: '1h ago', read: true },
    { id: 5, type: 'info', text: 'Daily network report generated', time: '3h ago', read: true },
  ],
  searchOpen: false,
  notificationPanelOpen: false,
};

export function getState() {
  return state;
}

export function setState(updates) {
  Object.assign(state, updates);
  listeners.forEach((callbacks, key) => {
    if (key in updates) {
      callbacks.forEach(cb => cb(state[key], state));
    }
  });
  // Also notify 'any' listeners
  if (listeners.has('*')) {
    listeners.get('*').forEach(cb => cb(state));
  }
}

export function subscribe(key, callback) {
  if (!listeners.has(key)) {
    listeners.set(key, new Set());
  }
  listeners.get(key).add(callback);
  return () => listeners.get(key).delete(callback);
}

export function login(user) {
  setState({
    isAuthenticated: true,
    currentUser: user,
  });
}

export function logout() {
  setState({
    isAuthenticated: false,
    currentUser: null,
  });
}

export default state;
