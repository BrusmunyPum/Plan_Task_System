"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import { 
  GitPullRequest, 
  ArrowLeft, 
  ThumbsUp, 
  Calendar, 
  CheckCircle, 
  Clock,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  quarter: string;
  status: 'PLANNED' | 'IN_PROGRESS' | 'IN_REVIEW' | 'RELEASED';
  category: 'Core System' | 'Analytics & KPI' | 'UI/UX Polish' | 'Integrations';
  votes: number;
}

export default function RoadmapPage() {
  const { query } = useGlobalSearch();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [userVoted, setUserVoted] = useState<Record<string, boolean>>({});

  const [items, setItems] = useState<RoadmapItem[]>([
    {
      id: 'ROAD-1',
      title: 'Real-Time Collaborative Cursor Support',
      description: 'Multi-user concurrent editing in task detail descriptions & mini conversation modals.',
      quarter: 'Q3 2026',
      status: 'IN_PROGRESS',
      category: 'Core System',
      votes: 42,
    },
    {
      id: 'ROAD-2',
      title: 'Automated KPI Score Export to PDF/Excel',
      description: 'Export individual member performance cards and weekly KPI reports with customizable metrics.',
      quarter: 'Q3 2026',
      status: 'IN_REVIEW',
      category: 'Analytics & KPI',
      votes: 38,
    },
    {
      id: 'ROAD-3',
      title: 'GitHub & GitLab Commit Webhook Integration',
      description: 'Automatically link Git commits and pull requests to tasks by mentioning task IDs.',
      quarter: 'Q4 2026',
      status: 'PLANNED',
      category: 'Integrations',
      votes: 29,
    },
    {
      id: 'ROAD-4',
      title: 'Dark & Light Glassmorphism UI Polish',
      description: 'Enhanced vibrant dark mode aesthetics, smooth micro-animations, and dynamic filter bar.',
      quarter: 'Q2 2026',
      status: 'RELEASED',
      category: 'UI/UX Polish',
      votes: 65,
    },
    {
      id: 'ROAD-5',
      title: 'Custom Workload & Capacity Formulas',
      description: 'Allow project managers to define custom formula points for capacity calculations.',
      quarter: 'Q4 2026',
      status: 'PLANNED',
      category: 'Analytics & KPI',
      votes: 18,
    },
  ]);

  const handleVote = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const isVoted = userVoted[id];
          return { ...item, votes: isVoted ? item.votes - 1 : item.votes + 1 };
        }
        return item;
      })
    );
    setUserVoted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = items.filter((item) => {
    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
    const normalizedQuery = query.trim().toLowerCase();
    return !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
  });

  const columns: { label: string; status: RoadmapItem['status']; color: string; icon: LucideIcon }[] = [
    { label: 'Planned', status: 'PLANNED', color: 'text-slate-400 border-slate-700 bg-slate-800/40', icon: Calendar },
    { label: 'In Progress', status: 'IN_PROGRESS', color: 'text-blue-400 border-blue-500/40 bg-blue-500/10', icon: Clock },
    { label: 'Under Review', status: 'IN_REVIEW', color: 'text-purple-400 border-purple-500/40 bg-purple-500/10', icon: Sparkles },
    { label: 'Released', status: 'RELEASED', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10', icon: CheckCircle },
  ];

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Top Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <GitPullRequest className="w-7 h-7 text-indigo-500" />
                <span>Product Roadmap & Future Releases</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                Explore upcoming feature releases, quarterly milestones, and vote on community feature requests.
              </p>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-extrabold">
            {['ALL', 'Core System', 'Analytics & KPI', 'UI/UX Polish', 'Integrations'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#18181c] text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {cat === 'ALL' ? 'All Categories' : cat}
              </button>
            ))}
          </div>

          {/* Kanban Columns Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {columns.map((col) => {
              const colItems = filteredItems.filter((i) => i.status === col.status);
              const ColIcon = col.icon;

              return (
                <div
                  key={col.status}
                  className="bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs flex flex-col space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <ColIcon className="w-4 h-4 text-blue-500" />
                      <h3 className="font-black text-sm text-slate-900 dark:text-white">
                        {col.label}
                      </h3>
                    </div>
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400">
                      {colItems.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {colItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 hover:border-blue-500/40 transition-all space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                            {item.category}
                          </span>
                          <span className="text-slate-400 dark:text-zinc-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.quarter}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-xs text-slate-900 dark:text-white mb-1">
                            {item.title}
                          </h4>
                          <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-zinc-800">
                          <button
                            onClick={() => handleVote(item.id)}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
                              userVoted[item.id]
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-blue-600 hover:text-white'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>{item.votes}</span>
                          </button>
                        </div>
                      </div>
                    ))}

                    {colItems.length === 0 && (
                      <div className="p-6 text-center text-xs font-semibold text-slate-400 dark:text-zinc-500 italic">
                        No features in this phase.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
    </AppShell>
  );
}
