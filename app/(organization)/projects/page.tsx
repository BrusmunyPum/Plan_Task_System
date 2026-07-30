"use client";

import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  FolderKanban,
  Layers3,
  Users,
} from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import { initialTasks, projects } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

export default function ProjectsPage() {
  const { query } = useGlobalSearch();
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProjects = projects.filter((project) =>
    !normalizedQuery ||
    project.name.toLowerCase().includes(normalizedQuery) ||
    project.id.toLowerCase().includes(normalizedQuery) ||
    project.subProjects.some((subproject) => subproject.name.toLowerCase().includes(normalizedQuery))
  );

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  <Briefcase className="h-4 w-4" />
                  Workspace
                </div>
                <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  All projects
                </h1>
                <p className="mt-1 text-sm font-medium text-slate-500 dark:text-zinc-400">
                  Browse projects first, then open one to see its tasks.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-700 shadow-xs dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200">
                <FolderKanban className="h-4 w-4 text-blue-500" />
                {visibleProjects.length} projects
              </span>
            </div>

            <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Project list">
              {visibleProjects.map((project) => {
                const projectTaskCount = initialTasks.filter((task) => task.projectId === project.id).length;

                return (
                  <Link
                    key={project.id}
                    href={`/tasks?project=${project.id}`}
                    className="group flex min-h-56 flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-zinc-800 dark:bg-[#18181c] dark:hover:border-blue-500/50"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm ${project.color}`}>
                        <FolderKanban className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-500 dark:text-zinc-500" />
                    </div>

                    <div className="mt-5">
                      <h2 className="text-lg font-black text-slate-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-zinc-400">
                        {project.id.toUpperCase()}
                      </p>
                    </div>

                    <div className="mt-auto grid grid-cols-3 gap-2 pt-6">
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-zinc-900/70">
                        <Layers3 className="h-3.5 w-3.5 text-indigo-500" />
                        <div className="mt-1.5 text-sm font-black text-slate-900 dark:text-white">
                          {project.subProjects.length}
                        </div>
                        <div className="text-[10px] font-bold text-slate-500 dark:text-zinc-500">
                          Subprojects
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-zinc-900/70">
                        <Users className="h-3.5 w-3.5 text-emerald-500" />
                        <div className="mt-1.5 text-sm font-black text-slate-900 dark:text-white">
                          {project.teamMembers.length}
                        </div>
                        <div className="text-[10px] font-bold text-slate-500 dark:text-zinc-500">
                          Members
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-zinc-900/70">
                        <FolderKanban className="h-3.5 w-3.5 text-blue-500" />
                        <div className="mt-1.5 text-sm font-black text-slate-900 dark:text-white">
                          {projectTaskCount}
                        </div>
                        <div className="text-[10px] font-bold text-slate-500 dark:text-zinc-500">
                          Tasks
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </section>
            {visibleProjects.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-sm font-bold text-slate-500 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-400">
                No projects match “{query}”.
              </div>
            )}
          </div>
        </div>
    </AppShell>
  );
}
