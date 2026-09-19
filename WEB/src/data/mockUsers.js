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
  },
  {
    id: 2,
    name: 'Ahmed Ben Salem',
    email: 'a.bensalem@attijari.com',
    role: 'security_manager',
    roleLabel: 'Security Manager',
    department: 'Information Security',
    avatar: 'AB',
    initials: 'AB',
  },
  {
    id: 3,
    name: 'Sana Trabelsi',
    email: 's.trabelsi@attijari.com',
    role: 'infra_manager',
    roleLabel: 'Infrastructure Manager',
    department: 'Infrastructure & Systems',
    avatar: 'ST',
    initials: 'ST',
  },
  {
    id: 4,
    name: 'Mohamed Cherif',
    email: 'm.cherif@attijari.com',
    role: 'executive',
    roleLabel: 'Executive',
    department: 'Executive Management',
    avatar: 'MC',
    initials: 'MC',
  },
];

export function getUserByRole(roleId) {
  return mockUsers.find(u => u.role === roleId) || mockUsers[0];
}
