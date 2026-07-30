"use client";

import React from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  CircleUserRound,
  ClipboardList,
} from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { initialTasks, projects, statusConfig } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

const currentUserName = 'Brusmuny Pum (Me)';

export default function MyWorkPage() {
  const { query } = useGlobalSearch();
  const normalizedQuery = query.trim().toLowerCase();
  const personalTasks = initialTasks.filter((task) =>
    task.assignee === currentUserName &&
    (
      !normalizedQuery ||
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.id.toLowerCase().includes(normalizedQuery) ||
      projects.find((project) => project.id === task.projectId)?.name.toLowerCase().includes(normalizedQuery)
    )
  );

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  <CircleUserRound className="h-4 w-4" />
                  My work
                </div>
                <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  Personal tasks
                </h1>
                <p className="mt-1 text-sm font-medium text-slate-500 dark:text-zinc-400">
                  Tasks assigned directly to you across every project.
                </p>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                <Briefcase className="h-4 w-4" />
                View all projects
              </Link>
            </div>

            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-zinc-800 dark:bg-[#18181c]">
              <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-blue-500" />
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Assigned to me
                  </h2>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                  {personalTasks.length}
                </span>
              </div>

              {personalTasks.length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                  {personalTasks.map((task) => {
                    const project = projects.find((item) => item.id === task.projectId);
                    const status = statusConfig[task.status] || {
                      label: task.status,
                      color: 'border-slate-300 bg-slate-100 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
                    };

                    return (
                      <div
                        key={task.id}
                        className="flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-zinc-900/60"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                                {task.id}
                              </span>
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {task.title}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                              <span className="inline-flex items-center gap-1.5">
                                <Briefcase className="h-3.5 w-3.5" />
                                {project?.name ?? 'Unknown project'}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <CalendarDays className="h-3.5 w-3.5" />
                                {task.date || 'No due date'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className={`inline-flex w-fit items-center rounded-lg border px-3 py-1 text-xs font-bold ${status.color}`}>
                          {status.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="px-6 py-14 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                  <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
                    No personal tasks
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-zinc-400">
                    You have no tasks assigned right now.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
    </AppShell>
  );
}
