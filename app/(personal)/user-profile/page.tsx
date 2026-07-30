"use client";

import React from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import { initialTasks, statusConfig } from '@/data/workspace';
import { 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Award, 
  ArrowLeft, 
  Briefcase,
  Edit,
  TrendingUp,
  Activity
} from 'lucide-react';

export default function UserProfilePage() {
  const user = {
    name: 'Brusmuny Pum',
    role: 'Lead Frontend & Product Engineer',
    department: 'Digital Team',
    email: 'brusmuny@digitalteam.com',
    phone: '+1 (555) 234-5678',
    joined: 'Jan 2024',
    initials: 'BP',
    kpiScore: 94,
    completedTasks: 38,
    pendingTasks: 6,
    activeProjects: 3,
  };

  const userTasks = initialTasks.slice(0, 5);

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Top Breadcrumb & Actions */}
          <div className="flex items-center justify-between">
            <Link
              href="/tasks"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>

            <Link
              href="/profile-settings"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all active:scale-95"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </Link>
          </div>

          {/* User Profile Hero Card */}
          <div className="bg-white dark:bg-[#18181c] border border-slate-200/80 dark:border-zinc-800 rounded-2xl shadow-xs overflow-hidden">
            {/* Gradient Banner Header */}
            <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
              <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Profile Content */}
            <div className="px-6 pb-6 relative">
              {/* Avatar Overlap */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-12 mb-6 gap-4">
                <div className="flex items-end gap-4">
                  <div className="w-24 h-24 rounded-2xl bg-cyan-600 text-white font-black text-3xl flex items-center justify-center border-4 border-white dark:border-[#18181c] shadow-lg shrink-0">
                    {user.initials}
                  </div>
                  <div className="pb-1">
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      {user.name}
                    </h1>
                    <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-3.5 h-3.5 text-blue-500" />
                      <span>{user.role}</span>
                      <span>•</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">{user.department}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-extrabold flex items-center gap-1.5 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Active Member
                  </span>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-zinc-800">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200/60 dark:border-zinc-800/60">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">Email</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">{user.email}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200/60 dark:border-zinc-800/60">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">Phone</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">{user.phone}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200/60 dark:border-zinc-800/60">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">Joined</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">{user.joined}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200/60 dark:border-zinc-800/60">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">KPI Rating</div>
                    <div className="text-xs font-extrabold text-amber-600 dark:text-amber-400 truncate">{user.kpiScore}% (Outstanding)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{user.completedTasks}</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Completed Tasks</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{user.pendingTasks}</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Tasks In Progress</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">{user.activeProjects}</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Active Projects</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white dark:bg-[#18181c] p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800 shadow-xs flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-900 dark:text-white">98.4%</div>
                <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">On-Time Delivery</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Assigned Tasks & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Assigned Tasks (2 Cols) */}
            <div className="lg:col-span-2 bg-white dark:bg-[#18181c] border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  <span>Assigned Work & Recent Tasks</span>
                </h3>
                <span className="text-xs font-bold text-slate-400 dark:text-zinc-500">
                  {userTasks.length} tasks assigned
                </span>
              </div>

              <div className="space-y-2.5">
                {userTasks.map((t) => {
                  const st = statusConfig[t.status] || {
                    label: t.status,
                    color: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
                  };

                  return (
                    <div
                      key={t.id}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/60 dark:border-zinc-800/80 hover:border-blue-500/40 bg-slate-50/70 dark:bg-zinc-900/40 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                          {t.id}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                            {t.title}
                          </div>
                          <div className="text-[11px] font-semibold text-slate-400 dark:text-zinc-400 flex items-center gap-2 mt-0.5 capitalize">
                            <span>{t.reqType}</span>
                            <span>•</span>
                            <span>Priority: {t.priority}</span>
                          </div>
                        </div>
                      </div>

                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border shrink-0 ${st.color}`}>
                        <span>{st.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Activity Stream (1 Col) */}
            <div className="bg-white dark:bg-[#18181c] border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-purple-500" />
                  <span>Recent Activity</span>
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-zinc-200">Completed task </span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">TASK-101</span>
                    <div className="text-[11px] font-medium text-slate-400 dark:text-zinc-500 mt-0.5">2 hours ago</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-zinc-200">Submitted Requirement </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">REQ-04</span>
                    <div className="text-[11px] font-medium text-slate-400 dark:text-zinc-500 mt-0.5">Yesterday at 4:30 PM</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-zinc-200">Updated KPI score to </span>
                    <span className="text-purple-600 dark:text-purple-400 font-bold">94%</span>
                    <div className="text-[11px] font-medium text-slate-400 dark:text-zinc-500 mt-0.5">3 days ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </AppShell>
  );
}
