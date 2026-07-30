"use client";

import React, { useState } from 'react';
import {
  CheckCircle2, Clock, Award, MessageSquare, BookOpen,
  ChevronDown, ChevronUp, Settings, RotateCcw, Save, TrendingUp, Users
} from 'lucide-react';
import { teamMembers, initialTasks, calculateMemberKPI, getInitials, getRandomColor, Task } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface KpiCategory {
  id: string;
  name: string;
  weight: number;
  color: string;
  accent: string;
  border: string;
  description: string;
}

const defaultCategories: KpiCategory[] = [
  { id: 'delivery',      name: 'Task Delivery',  weight: 30, color: 'bg-blue-600',    accent: 'text-blue-600 dark:text-blue-400',     border: 'border-blue-200 dark:border-blue-900',     description: 'Task completion rate & weighted priority points (Low=1, Med=2, High=3, Critical=5).' },
  { id: 'timeliness',    name: 'Timeliness',     weight: 20, color: 'bg-teal-500',    accent: 'text-teal-600 dark:text-teal-400',     border: 'border-teal-200 dark:border-teal-900',     description: 'On-time completion rate & schedule management against target deadlines.' },
  { id: 'quality',       name: 'Work Quality',   weight: 20, color: 'bg-purple-500',  accent: 'text-purple-600 dark:text-purple-400',  border: 'border-purple-200 dark:border-purple-900',  description: 'First-review acceptance rate, zero-defect compliance & low task reopen rate.' },
  { id: 'communication', name: 'Communication',  weight: 15, color: 'bg-amber-500',   accent: 'text-amber-600 dark:text-amber-400',    border: 'border-amber-200 dark:border-amber-900',    description: 'Progress update frequency, comment responsiveness & active team collaboration.' },
  { id: 'discipline',    name: 'Discipline',     weight: 15, color: 'bg-emerald-500', accent: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-900', description: 'Process discipline, requirement compliance & documentation completeness.' },
];

const categoryIcons: Record<string, React.ReactNode> = {
  delivery:      <CheckCircle2 className="w-4 h-4" />,
  timeliness:    <Clock className="w-4 h-4" />,
  quality:       <Award className="w-4 h-4" />,
  communication: <MessageSquare className="w-4 h-4" />,
  discipline:    <BookOpen className="w-4 h-4" />,
};

interface KpiViewProps {
  tasks?: Task[];
}

export default function KpiView({ tasks = initialTasks }: KpiViewProps) {
  const { query } = useGlobalSearch();
  const [categories, setCategories] = useState<KpiCategory[]>(defaultCategories);
  const [editingWeights, setEditingWeights] = useState(false);
  const [draftWeights, setDraftWeights] = useState<Record<string, number>>(() =>
    Object.fromEntries(defaultCategories.map(c => [c.id, c.weight]))
  );
  const [expandedMember, setExpandedMember] = useState<string | null>(null);

  const totalWeight = Object.values(draftWeights).reduce((a, b) => a + b, 0);

  const handleSaveWeights = () => {
    setCategories(prev =>
      prev.map(c => ({ ...c, weight: draftWeights[c.id] ?? c.weight }))
    );
    setEditingWeights(false);
  };

  const handleReset = () => {
    const reset = Object.fromEntries(defaultCategories.map(c => [c.id, c.weight]));
    setDraftWeights(reset);
    setCategories(defaultCategories);
    setEditingWeights(false);
  };

  const memberScores = teamMembers.map((name: string) => {
    const kpi = calculateMemberKPI(name, tasks);
    const memberTasks = tasks.filter((t: Task) => t.assignee === name);
    const commentTotal = memberTasks.reduce((s: number, t: Task) => s + (t.commentCount || 0), 0);

    const scoreMap: Record<string, number> = {
      delivery:      kpi.completionRate,
      timeliness:    kpi.onTimeRate,
      quality:       Math.min(100, kpi.completionRate + 5),
      communication: Math.min(100, commentTotal * 10 + 50),
      discipline:    kpi.completionRate,
    };

    const composite = categories.reduce((sum, cat) => {
      return sum + (scoreMap[cat.id] ?? 0) * (cat.weight / 100);
    }, 0);

    return { name, initials: getInitials(name), color: getRandomColor(name), kpi, scoreMap, composite: Math.round(composite) };
  }).filter((member) => member.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 overflow-y-auto transition-colors select-none font-sans">
      {/* Header */}
      <div className="px-8 py-4 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#151518] flex items-center justify-between shrink-0 shadow-xs">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h1 className="font-extrabold text-base text-slate-900 dark:text-zinc-100">KPI Framework</h1>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-extrabold">
            {memberScores.length} members
          </span>
        </div>
        <div className="flex items-center gap-2">
          {editingWeights ? (
            <>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${totalWeight === 100 ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300' : 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300'}`}>
                Total: {totalWeight}% {totalWeight !== 100 ? '⚠ must equal 100' : '✓'}
              </span>
              <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors border border-slate-200 dark:border-zinc-700">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                disabled={totalWeight !== 100}
                onClick={handleSaveWeights}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shadow-sm"
              >
                <Save className="w-3.5 h-3.5" /> Save weights
              </button>
            </>
          ) : (
            <button onClick={() => setEditingWeights(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 transition-colors">
              <Settings className="w-3.5 h-3.5" /> Edit weights
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {/* Category Cards */}
        <div>
          <h2 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-3">KPI Categories & Weights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {categories.map(cat => (
              <div key={cat.id} className={`rounded-2xl border ${cat.border} bg-white dark:bg-[#1a1a1f] p-4 flex flex-col gap-2 shadow-xs`}>
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-xl ${cat.color} text-white flex items-center justify-center shadow-sm`}>
                    {categoryIcons[cat.id]}
                  </div>
                  {editingWeights ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="number" min={0} max={100}
                        value={draftWeights[cat.id]}
                        onChange={e => setDraftWeights(prev => ({ ...prev, [cat.id]: Number(e.target.value) }))}
                        className="w-14 text-right text-sm font-extrabold rounded-lg border border-slate-300 dark:border-zinc-600 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <span className="text-xs text-slate-400">%</span>
                    </div>
                  ) : (
                    <span className={`text-lg font-extrabold ${cat.accent}`}>{cat.weight}%</span>
                  )}
                </div>
                <div className="font-extrabold text-sm text-slate-800 dark:text-zinc-100">{cat.name}</div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed">{cat.description}</div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-zinc-800 mt-1 overflow-hidden">
                  <div className={`h-full rounded-full ${cat.color} transition-all`} style={{ width: `${editingWeights ? draftWeights[cat.id] : cat.weight}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Member Scores */}
        <div>
          <h2 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" /> Member KPI Scores
          </h2>
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-xs">
            {/* Table Head */}
            <div
              className="grid text-[11px] font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-wider border-b border-slate-100 dark:border-zinc-800 px-5 py-3"
              style={{ gridTemplateColumns: '2fr repeat(5, 1fr) 1fr' }}
            >
              <span>Member</span>
              {categories.map(c => <span key={c.id} className="text-center">{c.name.split(' ')[0]}</span>)}
              <span className="text-center">Score</span>
            </div>

            {memberScores.map((m, idx) => (
              <React.Fragment key={m.name}>
                <div
                  className={`grid items-center px-5 py-3.5 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-zinc-800/60 ${idx < memberScores.length - 1 ? 'border-b border-slate-100 dark:border-zinc-800/60' : ''} ${expandedMember === m.name ? 'bg-slate-50 dark:bg-zinc-800/40' : ''}`}
                  style={{ gridTemplateColumns: '2fr repeat(5, 1fr) 1fr' }}
                  onClick={() => setExpandedMember(expandedMember === m.name ? null : m.name)}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-full ${m.color} text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 shadow-xs`}>
                      {m.initials}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-zinc-100 truncate max-w-[120px]">{m.name}</div>
                      <div className="text-[10px] text-slate-400 dark:text-zinc-500">{m.kpi.totalTasks} tasks</div>
                    </div>
                    {expandedMember === m.name ? <ChevronUp className="w-3.5 h-3.5 text-slate-400 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />}
                  </div>

                  {categories.map(cat => {
                    const score = m.scoreMap[cat.id] ?? 0;
                    return (
                      <div key={cat.id} className="flex flex-col items-center gap-1">
                        <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">{score}%</span>
                        <div className="w-10 h-1 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                          <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${score}%` }} />
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex justify-center">
                    <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${m.composite >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300' : m.composite >= 60 ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300' : 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300'}`}>
                      {m.composite}%
                    </span>
                  </div>
                </div>

                {expandedMember === m.name && (
                  <div className="px-6 py-4 bg-slate-50/80 dark:bg-zinc-800/30 border-b border-slate-100 dark:border-zinc-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {categories.map(cat => (
                      <div key={cat.id} className={`rounded-xl border ${cat.border} bg-white dark:bg-[#1a1a1f] p-3`}>
                        <div className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500 mb-1">{cat.name}</div>
                        <div className={`text-lg font-extrabold ${cat.accent}`}>{m.scoreMap[cat.id] ?? 0}%</div>
                        <div className="text-[10px] text-slate-400 dark:text-zinc-500">weight: {cat.weight}%</div>
                        <div className="h-1 rounded-full bg-slate-100 dark:bg-zinc-800 mt-2 overflow-hidden">
                          <div className={`h-full rounded-full ${cat.color}`} style={{ width: `${m.scoreMap[cat.id] ?? 0}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
