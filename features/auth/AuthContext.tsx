"use client";

import React, { createContext, useContext, useSyncExternalStore } from 'react';
import { getInitials, getRandomColor } from '@/data/workspace';
import {
  hasPermission,
  Permission,
  UserRole,
} from '@/features/auth/authorization';

export type UserProfile = {
  name: string;
  jobTitle: string;
  accessRole: UserRole;
  email: string;
  phone: string;
  initials: string;
  color: string;
};

export const defaultUserProfiles: Record<string, UserProfile> = {
  'John Doe': {
    name: 'John Doe',
    jobTitle: 'Lead Frontend Engineer',
    accessRole: 'admin',
    email: 'john.doe@company.com',
    phone: '+1 (555) 234-5678',
    initials: 'JD',
    color: 'bg-gradient-to-tr from-brand-600 to-indigo-600',
  },
  'Sarah J.': {
    name: 'Sarah J.',
    jobTitle: 'Senior Fullstack Engineer',
    accessRole: 'member',
    email: 'sarah.j@company.com',
    phone: '+1 (555) 345-6789',
    initials: 'SJ',
    color: 'bg-gradient-to-tr from-rose-500 to-pink-600',
  },
  'Alex R.': {
    name: 'Alex R.',
    jobTitle: 'Lead Backend Architect',
    accessRole: 'owner',
    email: 'alex.r@company.com',
    phone: '+1 (555) 456-7890',
    initials: 'AR',
    color: 'bg-gradient-to-tr from-blue-600 to-cyan-600',
  },
  'Mike T.': {
    name: 'Mike T.',
    jobTitle: 'QA & Test Automation Lead',
    accessRole: 'member',
    email: 'mike.t@company.com',
    phone: '+1 (555) 567-8901',
    initials: 'MT',
    color: 'bg-gradient-to-tr from-purple-600 to-indigo-600',
  },
  'Emily Chen': {
    name: 'Emily Chen',
    jobTitle: 'UI/UX & Product Designer',
    accessRole: 'viewer',
    email: 'emily.c@company.com',
    phone: '+1 (555) 678-9012',
    initials: 'EC',
    color: 'bg-gradient-to-tr from-emerald-500 to-teal-600',
  },
};

interface AuthContextType {
  currentUser: UserProfile | null;
  isLoggedIn: boolean;
  login: (memberName: string) => void;
  logout: () => void;
  can: (permission: Permission) => boolean;
  allProfiles: UserProfile[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AUTH_STORAGE_KEY = 'app_user_profile';
const AUTH_CHANGE_EVENT = 'planflow-auth-change';
const LOGGED_OUT_VALUE = '__logged_out__';

const subscribeToAuth = (onStoreChange: () => void) => {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(AUTH_CHANGE_EVENT, onStoreChange);
  };
};

const getAuthSnapshot = () => localStorage.getItem(AUTH_STORAGE_KEY) ?? LOGGED_OUT_VALUE;
const getServerAuthSnapshot = () => LOGGED_OUT_VALUE;

const profileForName = (memberName: string): UserProfile =>
  defaultUserProfiles[memberName] || {
    name: memberName,
    jobTitle: 'Team Member',
    accessRole: 'member',
    email: `${memberName.toLowerCase().replace(/\s+/g, '.')}@company.com`,
    phone: '+1 (555) 000-0000',
    initials: getInitials(memberName),
    color: getRandomColor(memberName),
  };

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const selectedUserName = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getServerAuthSnapshot,
  );
  const currentUser = selectedUserName === LOGGED_OUT_VALUE
    ? null
    : profileForName(selectedUserName);

  const login = (memberName: string) => {
    localStorage.setItem(AUTH_STORAGE_KEY, memberName);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  };

  const logout = () => {
    localStorage.setItem(AUTH_STORAGE_KEY, LOGGED_OUT_VALUE);
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  };

  const allProfiles = Object.values(defaultUserProfiles);
  const can = (permission: Permission) =>
    currentUser ? hasPermission(currentUser.accessRole, permission) : false;

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: currentUser !== null,
        login,
        logout,
        can,
        allProfiles,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
