"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Plus, Layers } from 'lucide-react';
import { initialMembers, Member, projects } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface MembersViewProps {
  currentProjectId?: string;
  currentSubProjectId?: string;
}

export default function MembersView({
  currentProjectId = 'proj-1',
  currentSubProjectId
}: MembersViewProps) {
  const router = useRouter();
  const members: Member[] = initialMembers;
  const { query: searchQuery } = useGlobalSearch();

  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0];
  const currentSubProject = currentProject.subProjects?.find(s => s.id === currentSubProjectId);

  const filteredMembers = members.filter((m) => {
    // Filter by subproject or project if assigned
    if (currentSubProjectId) {
      if (m.subProjectId !== currentSubProjectId) return false;
    } else if (currentProjectId) {
      if (m.projectId !== currentProjectId) return false;
    }

    if (searchQuery) {
      const term = searchQuery.toLowerCase();
      return (
        m.name.toLowerCase().includes(term) ||
        m.email.toLowerCase().includes(term) ||
        m.role.toLowerCase().includes(term)
      );
    }
    return true;
  });

  return (
    <div className="flex-1 min-w-0 flex flex-col h-full bg-slate-50 text-slate-900 dark:bg-[#121214] dark:text-zinc-100 overflow-hidden transition-colors select-none font-sans">
      {/* Table Header Section */}
      <div className="px-8 max-md:px-4 py-4 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#151518] flex max-md:flex-col max-md:items-stretch items-center justify-between gap-3 shrink-0 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 font-bold text-sm text-slate-900 dark:text-zinc-100">
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
            <span>Active users</span>
            {currentSubProject ? (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-extrabold flex items-center gap-1">
                <Layers className="w-3 h-3" />
                {currentProject.name} → {currentSubProject.name}
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-xs text-slate-700 dark:text-zinc-300 font-extrabold">
                {currentProject.name} ({filteredMembers.length})
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 max-md:w-full">
          <button
            onClick={() => router.push('/team')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Invite member</span>
          </button>
        </div>
      </div>

      {/* Members Directory Table */}
      <div className="flex-1 min-w-0 overflow-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-bold text-xs bg-slate-100/80 dark:bg-[#161619] uppercase tracking-wider">
              <th className="py-4 px-8 w-1/3">Name</th>
              <th className="py-4 px-8 w-1/3">Email</th>
              <th className="py-4 px-8 w-1/5">Role in project</th>
              <th className="py-4 px-8 w-1/6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-zinc-800/60 bg-white dark:bg-[#141417]">
            {filteredMembers.map((member) => (
              <tr
                key={member.id}
                className="hover:bg-slate-100/60 dark:hover:bg-zinc-800/30 transition-colors group cursor-pointer"
              >
                {/* Member Avatar + Name */}
                <td className="py-4 px-8">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full ${member.color} text-white font-bold text-xs flex items-center justify-center shadow-xs shrink-0`}
                    >
                      {member.initials}
                    </div>
                    <span className="font-bold text-sm text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {member.name}
                    </span>
                  </div>
                </td>

                {/* Email Address */}
                <td className="py-4 px-8 text-slate-600 dark:text-zinc-400 font-mono text-xs font-medium">
                  {member.email}
                </td>

                {/* Role in Project */}
                <td className="py-4 px-8">
                  <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/60 text-slate-700 dark:text-zinc-300 font-semibold text-xs">
                    {member.role}
                  </span>
                </td>

                {/* Status Indicator */}
                <td className="py-4 px-8">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                      {member.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
