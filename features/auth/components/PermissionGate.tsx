"use client";

import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { Permission } from '@/features/auth/authorization';

interface PermissionGateProps {
  permission: Permission;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function PermissionGate({
  permission,
  children,
  fallback = null,
}: PermissionGateProps) {
  const { can } = useAuth();
  return can(permission) ? children : fallback;
}

export function AccessDenied({
  title = 'Access restricted',
  message = 'Your role does not have permission to view this area.',
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="max-w-md rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center dark:border-amber-900/60 dark:bg-amber-950/20">
        <ShieldAlert className="mx-auto mb-3 h-8 w-8 text-amber-600 dark:text-amber-400" />
        <h1 className="text-lg font-black text-slate-900 dark:text-white">{title}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{message}</p>
      </div>
    </div>
  );
}
