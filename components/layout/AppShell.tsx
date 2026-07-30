"use client";

import React from 'react';
import DualSidebar from '@/components/layout/DualSidebar';
import Header from '@/components/layout/Header';

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Shared frame for standalone application pages.
 *
 * Workspace tools use WorkspacePage because they need task-specific header
 * controls. All other authenticated pages should use this shell so navigation,
 * search, responsive behavior, and theming stay consistent.
 */
export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans text-slate-900 transition-colors selection:bg-blue-600/30 selection:text-blue-200 dark:bg-zinc-950 dark:text-zinc-100">
      <DualSidebar />
      <main className="relative flex h-screen min-w-0 flex-1 flex-col overflow-hidden bg-slate-50 transition-colors max-lg:w-full max-lg:flex-none dark:bg-[#121214]">
        <Header />
        {children}
      </main>
    </div>
  );
}
