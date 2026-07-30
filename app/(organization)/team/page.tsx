"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import {
  initialMembers,
  initialTasks,
  Member,
  getInitials,
  getRandomColor,
} from '@/data/workspace';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Briefcase, 
  ArrowLeft,
  GraduationCap,
  Gauge,
  X,
} from 'lucide-react';
import { useGlobalSearch } from '@/features/search/SearchContext';
import { useAuth } from '@/features/auth/AuthContext';
import {
  AccessDenied,
  PermissionGate,
} from '@/features/auth/components/PermissionGate';

export default function TeamPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'ENGINEERING' | 'QA' | 'INTERN'>('ALL');
  const { query: searchQuery } = useGlobalSearch();
  const { can } = useAuth();
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    name: '',
    email: '',
    role: 'Project member',
    team: 'ENGINEERING' as 'ENGINEERING' | 'QA' | 'INTERN',
  });

  const assignedTaskCount = (memberName: string) =>
    initialTasks.filter((task) => task.assignee === memberName).length;
  const capacityFor = (memberName: string) => Math.min(100, assignedTaskCount(memberName) * 25);
  const internCount = members.filter((member) => member.projectId === 'proj-3').length;
  const averageCapacity = members.length
    ? Math.round(members.reduce((total, member) => total + capacityFor(member.name), 0) / members.length)
    : 0;

  const filteredMembers = members.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (roleFilter === 'INTERN') return m.projectId === 'proj-3';
    if (roleFilter === 'ENGINEERING') return m.projectId === 'proj-1';
    if (roleFilter === 'QA') return m.projectId === 'proj-2';
    
    return true;
  });

  const handleInvite = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!can('member:invite')) return;
    const name = inviteForm.name.trim();
    const email = inviteForm.email.trim().toLowerCase();
    if (!name || !email) return;

    const projectId = inviteForm.team === 'ENGINEERING'
      ? 'proj-1'
      : inviteForm.team === 'QA'
        ? 'proj-2'
        : 'proj-3';
    const newMember: Member = {
      id: `member-${Date.now()}`,
      name,
      email,
      role: inviteForm.team === 'INTERN' ? 'Project intern' : inviteForm.role,
      status: 'Active',
      initials: getInitials(name),
      color: getRandomColor(name),
      projectId,
    };

    setMembers((current) => [...current, newMember]);
    setInviteForm({ name: '', email: '', role: 'Project member', team: 'ENGINEERING' });
    setIsInviteModalOpen(false);
  };

  if (!can('member:view')) {
    return (
      <AppShell>
        <AccessDenied message="Your role cannot view organization members." />
      </AppShell>
    );
  }

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Workspace</span>
              </Link>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                <span>Team & Member Management</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                Overview of team members, intern roster, roles, task capacity, and KPI performance.
              </p>
            </div>

            <PermissionGate permission="member:invite">
              <button
                onClick={() => setIsInviteModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-sm transition-all active:scale-95 flex items-center gap-2 shrink-0 self-start sm:self-auto"
              >
                <UserPlus className="w-4 h-4" />
                <span>Invite New Member</span>
              </button>
            </PermissionGate>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{members.length}</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Total Members</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {internCount}
                </div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Intern Roster</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{averageCapacity}%</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Avg Capacity Used</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                <Gauge className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">3</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Active Projects</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#18181c] p-3 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-xs">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-zinc-800/80 p-1 rounded-xl text-xs font-extrabold overflow-x-auto">
              <button
                onClick={() => setRoleFilter('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  roleFilter === 'ALL'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                All Members ({members.length})
              </button>
              <button
                onClick={() => setRoleFilter('ENGINEERING')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  roleFilter === 'ENGINEERING'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                Engineering
              </button>
              <button
                onClick={() => setRoleFilter('QA')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  roleFilter === 'QA'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                QA Team
              </button>
              <button
                onClick={() => setRoleFilter('INTERN')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  roleFilter === 'INTERN'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                Intern Roster
              </button>
            </div>

          </div>

          {/* Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredMembers.map((m) => (
              (() => {
                const taskCount = assignedTaskCount(m.name);
                const capacity = capacityFor(m.name);
                return (
              <div
                key={m.id}
                className="bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 hover:border-blue-500/50 rounded-2xl p-5 shadow-xs transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-2xl ${m.color} text-white font-black text-sm flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      {m.initials}
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700 uppercase">
                      {m.projectId === 'proj-3' ? 'INTERN' : 'FULL-TIME'}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                    {m.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                    {m.role}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800/80 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
                      <span className="font-medium text-[11px]">Tasks Assigned</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">{taskCount}</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
                      <span className="font-medium text-[11px]">Capacity Load</span>
                      <span className="font-extrabold text-blue-600 dark:text-blue-400">
                        {capacity}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${capacity}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between">
                  <a
                    href={`mailto:${m.email}`}
                    className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{m.email}</span>
                  </a>
                </div>
              </div>
                );
              })()
            ))}
            {filteredMembers.length === 0 && (
              <div className="sm:col-span-2 md:col-span-3 lg:col-span-4 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/40 p-10 text-center">
                <p className="font-bold text-sm">No team members found</p>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">Try another search or team filter.</p>
              </div>
            )}
          </div>
        </div>
      {isInviteModalOpen && can('member:invite') && (
        <div
          className="fixed inset-0 z-[150] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsInviteModalOpen(false);
          }}
        >
          <form
            onSubmit={handleInvite}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-[#18181c] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-member-title"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-zinc-800">
              <div>
                <h2 id="invite-member-title" className="font-black text-base">Invite a team member</h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Add a member to this frontend workspace.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800"
                aria-label="Close invite dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <label className="block text-xs font-bold">
                Full name
                <input
                  required
                  autoFocus
                  value={inviteForm.name}
                  onChange={(event) => setInviteForm((form) => ({ ...form, name: event.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Member name"
                />
              </label>
              <label className="block text-xs font-bold">
                Email address
                <input
                  required
                  type="email"
                  value={inviteForm.email}
                  onChange={(event) => setInviteForm((form) => ({ ...form, email: event.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="name@company.com"
                />
              </label>
              <label className="block text-xs font-bold">
                Team
                <select
                  value={inviteForm.team}
                  onChange={(event) => setInviteForm((form) => ({
                    ...form,
                    team: event.target.value as typeof form.team,
                  }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="ENGINEERING">Engineering</option>
                  <option value="QA">QA Team</option>
                  <option value="INTERN">Intern Roster</option>
                </select>
              </label>
              <label className="block text-xs font-bold">
                Role
                <select
                  value={inviteForm.role}
                  disabled={inviteForm.team === 'INTERN'}
                  onChange={(event) => setInviteForm((form) => ({ ...form, role: event.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-60"
                >
                  <option>Project member</option>
                  <option>Project admin</option>
                  <option>Project owner</option>
                </select>
              </label>
            </div>

            <div className="flex justify-end gap-2 px-5 py-4 border-t border-slate-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white"
              >
                Add member
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
