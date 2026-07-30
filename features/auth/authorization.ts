export const userRoles = ['viewer', 'member', 'admin', 'owner'] as const;

export type UserRole = (typeof userRoles)[number];

export const permissions = [
  'workspace:view',
  'task:create',
  'task:update',
  'note:update',
  'member:view',
  'member:invite',
  'member:manage',
  'project:manage',
  'role:manage',
] as const;

export type Permission = (typeof permissions)[number];

const rolePermissions = {
  viewer: ['workspace:view'],
  member: ['workspace:view', 'task:create', 'task:update', 'note:update', 'member:view'],
  admin: [
    'workspace:view',
    'task:create',
    'task:update',
    'note:update',
    'member:view',
    'member:invite',
    'member:manage',
    'project:manage',
  ],
  owner: permissions,
} satisfies Record<UserRole, readonly Permission[]>;

export const roleLabels: Record<UserRole, string> = {
  viewer: 'Viewer',
  member: 'Member',
  admin: 'Administrator',
  owner: 'Owner',
};

export function hasPermission(role: UserRole, permission: Permission) {
  return (rolePermissions[role] as readonly Permission[]).includes(permission);
}

export function getPermissionsForRole(role: UserRole): readonly Permission[] {
  return rolePermissions[role];
}
