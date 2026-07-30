"use client";

import React from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import { 
  Box, 
  ArrowLeft, 
  CheckCircle2, 
  Calendar,
} from 'lucide-react';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface ReleaseUpdate {
  version: string;
  date: string;
  badge: 'MAJOR FEATURE' | 'IMPROVEMENT' | 'BUG FIX' | 'PERFORMANCE';
  title: string;
  description: string;
  changes: string[];
}

export default function UpdatesPage() {
  const { query } = useGlobalSearch();
  const updates: ReleaseUpdate[] = [
    {
      version: 'v2.4.0',
      date: 'July 28, 2026',
      badge: 'MAJOR FEATURE',
      title: 'Unified Single-Page Application (SPA) Tool Architecture & KPI Module',
      description: 'Streamlined dashboard layout with zero-latency tab switching between Tasks, Calendar, Notes, Members, Requirements, KPI, and Capacity views.',
      changes: [
        'Added dynamic Tool View Switcher in the secondary sidebar.',
        'Integrated individual developer KPI rating calculations with custom weight factors.',
        'Added live capacity load progress indicators across all team members.',
        'Fixed theme hydration flicker with seamless dark/light mode toggle.',
      ],
    },
    {
      version: 'v2.3.1',
      date: 'July 15, 2026',
      badge: 'PERFORMANCE',
      title: 'Virtualization & High-Speed Data Grid Optimizations',
      description: 'Significantly enhanced rendering velocity when displaying over 500+ tasks in Table View and Kanban Board.',
      changes: [
        'Optimized state mutations in TaskModal and DropdownPopover.',
        'Reduced bundle size by removing redundant third-party dependencies.',
        'Added responsive mobile sidebar toggle drawer.',
      ],
    },
    {
      version: 'v2.2.0',
      date: 'June 30, 2026',
      badge: 'IMPROVEMENT',
      title: 'Advanced Filter & Grouping Toolbar',
      description: 'Customizable task grouping by Status, Assignee, Priority, or Project ID with instant manual sorting.',
      changes: [
        'Added FilterToolbar with toggleable visibility in top header.',
        'Support multi-select dropdown popover for inline task attribute editing.',
        'Enhanced exported CSV & Excel data formatting in exportUtils.',
      ],
    },
  ];

  const normalizedQuery = query.trim().toLowerCase();
  const visibleUpdates = updates.filter((update) =>
    !normalizedQuery ||
    update.version.toLowerCase().includes(normalizedQuery) ||
    update.title.toLowerCase().includes(normalizedQuery) ||
    update.description.toLowerCase().includes(normalizedQuery) ||
    update.changes.some((change) => change.toLowerCase().includes(normalizedQuery))
  );

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 max-w-4xl mx-auto w-full">
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <Box className="w-7 h-7 text-cyan-500" />
                <span>Latest Platform Updates & Release Changelog</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                Stay updated with new features, performance enhancements, and system maintenance.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-extrabold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Timeline Feed */}
          <div className="space-y-6 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-zinc-800">
            {visibleUpdates.map((up) => (
              <div key={up.version} className="relative pl-10">
                {/* Node Dot */}
                <div className="absolute left-2.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-blue-600 border-4 border-white dark:border-[#121214] shadow-xs" />

                <div className="bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-4">
                  {/* Release Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-zinc-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-slate-900 dark:text-white">
                        {up.version}
                      </span>
                      <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                        up.badge === 'MAJOR FEATURE'
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                          : up.badge === 'PERFORMANCE'
                          ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20'
                          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {up.badge}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-slate-400 dark:text-zinc-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{up.date}</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-1">
                      {up.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {up.description}
                    </p>
                  </div>

                  {/* Changes List */}
                  <div className="bg-slate-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-slate-100 dark:border-zinc-800/80 space-y-2">
                    <div className="text-[11px] font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                      Key Highlights & Release Notes
                    </div>
                    {up.changes.map((c, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs font-bold text-slate-800 dark:text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </AppShell>
  );
}
