// =========================================================
// MOCK USERS — Demo user accounts
// =========================================================

export const mockUsers = [
  {
    id: 1,
    name: 'Koussay Faidi',
    email: 'k.faidi@attijari.com',
    role: 'network_manager',
    roleLabel: 'Network Manager',
    department: 'Network Operations',
    avatar: 'KF',
    initials: 'KF',
  }
];

export function getUserByRole(roleId) {
  // Always return Koussay Faidi since he is the only user now
  return mockUsers[0];
}
