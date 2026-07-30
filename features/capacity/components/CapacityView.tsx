"use client";

import React, { useState } from 'react';
import { Save, RotateCcw, Gauge, AlertTriangle, CheckCircle2, MinusCircle } from 'lucide-react';
import { initialTasks, getInitials, getRandomColor, priorityPoints, Task } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface MemberCapacity {
  name: string;
  maxCapacity: number;
}

const defaultCapacities: MemberCapacity[] = [
  { name: 'Koeun Khouch',       maxCapacity: 4 },
  { name: 'Choeng Kimlay',      maxCapacity: 4 },
  { name: 'Chanaliza In',       maxCapacity: 4 },
  { name: 'Piseth Panhavorn',   maxCapacity: 4 },
  { name: 'Brusmuny Pum (Me)',  maxCapacity: 4 },
  { name: 'Kren Sela',          maxCapacity: 4 },
  { name: 'Sokhchhay Leng',     maxCapacity: 4 },
  { name: 'Sokhchhay Long',     maxCapacity: 4 },
  { name: 'Norint Ros',         maxCapacity: 4 },
  { name: 'Mongkul Hak',        maxCapacity: 4 },
  { name: 'Raksa',              maxCapacity: 5 },
  { name: 'Vutthin Vathanak',   maxCapacity: 3 },
  { name: 'Chhunly Un',         maxCapacity: 3 },
];

interface CapacityViewProps {
  tasks?: Task[];
}

export default function CapacityView({ tasks = initialTasks }: CapacityViewProps) {
  const { query } = useGlobalSearch();
  const [capacities, setCapacities] = useState<MemberCapacity[]>(defaultCapacities);
  const [draft, setDraft] = useState<Record<string, number>>(
    Object.fromEntries(defaultCapacities.map(c => [c.name, c.maxCapacity]))
  );
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setCapacities(prev => prev.map(c => ({ ...c, maxCapacity: draft[c.name] ?? c.maxCapacity })));
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setDraft(Object.fromEntries(defaultCapacities.map(c => [c.name, c.maxCapacity])));
    setCapacities(defaultCapacities);
    setEditing(false);
  };

  const memberStats = capacities.map(cap => {
    const memberTasks = tasks.filter(t => t.assignee === cap.name);
    const activeTasks = memberTasks.filter(t => !['completed', 'cancelled'].includes(t.status));
    const completedTasks = memberTasks.filter(t => t.status === 'completed');
    const maxCap = editing ? (draft[cap.name] ?? cap.maxCapacity) : cap.maxCapacity;
    const capacityRate = maxCap > 0 ? Math.round((activeTasks.length / maxCap) * 100) : 0;
    const completionPct = memberTasks.length > 0 ? Math.round((completedTasks.length / memberTasks.length) * 100) : 100;
    const priorityLoad = activeTasks.reduce((s, t) => s + (priorityPoints[t.priority] || 0), 0);

    let status: { label: string; color: string; icon: React.ReactNode; bar: string };
    if (activeTasks.length === 0) {
      status = { label: 'Available',     color: 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700',          icon: <MinusCircle className="w-3.5 h-3.5" />,  bar: 'bg-slate-400' };
    } else if (capacityRate >= 100) {
      status = { label: 'Overloaded',    color: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800',          icon: <AlertTriangle className="w-3.5 h-3.5" />, bar: 'bg-rose-500' };
    } else if (capacityRate >= 75) {
      status = { label: 'High Load',     color: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800',    icon: <Gauge className="w-3.5 h-3.5" />,         bar: 'bg-amber-500' };
    } else {
      status = { label: 'Optimal Load',  color: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800', icon: <CheckCircle2 className="w-3.5 h-3.5" />,  bar: 'bg-emerald-500' };
    }

    return { ...cap, activeTasks, completedTasks, capacityRate, completionPct, priorityLoad, maxCap, status };
  }).filter((member) => member.name.toLowerCase().includes(query.trim().toLowerCase()));

  const totalActive = memberStats.reduce((s, m) => s + m.activeTasks.length, 0);
  const overloaded  = memberStats.filter(m => m.capacityRate >= 100).length;
  const available   = memberStats.filter(m => m.activeTasks.length === 0).length;

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 overflow-y-auto transition-colors select-none font-sans">
      {/* Header */}
      <div className="px-8 py-4 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#151518] flex items-center justify-between shrink-0 shadow-xs">
        <div className="flex items-center gap-3">
          <Gauge className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h1 className="font-extrabold text-base text-slate-900 dark:text-zinc-100">Team Capacity</h1>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
            {memberStats.length} members
          </span>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Saved!
            </span>
          )}
          {editing ? (
            <>
              <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 transition-colors">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-sm">
                <Save className="w-3.5 h-3.5" /> Save capacity
              </button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 transition-colors">
              <Gauge className="w-3.5 h-3.5" /> Edit capacity
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-xs">
            <div className="text-2xl font-extrabold text-slate-800 dark:text-zinc-100">{totalActive}</div>
            <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Active tasks in progress</div>
          </div>
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-rose-200 dark:border-rose-900 p-5 shadow-xs">
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{overloaded}</div>
            <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Members overloaded</div>
          </div>
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-emerald-200 dark:border-emerald-900 p-5 shadow-xs">
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{available}</div>
            <div className="text-xs font-bold text-slate-500 dark:text-zinc-400 mt-0.5">Members available</div>
          </div>
        </div>

        {/* Member capacity rows */}
        <div>
          <h2 className="text-xs font-extrabold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
            Member Capacity
            {editing && <span className="ml-2 text-emerald-600 dark:text-emerald-400 normal-case font-bold">— editing max task slots</span>}
          </h2>
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-xs divide-y divide-slate-100 dark:divide-zinc-800/60">
            {memberStats.map((m) => (
              <div key={m.name} className="px-5 py-4 flex items-center gap-5 hover:bg-slate-50 dark:hover:bg-zinc-800/40 transition-colors">
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full ${getRandomColor(m.name)} text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 shadow-xs`}>
                  {getInitials(m.name)}
                </div>

                {/* Name & status */}
                <div className="w-40 shrink-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-zinc-100 truncate">{m.name}</div>
                  <div className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${m.status.color}`}>
                    {m.status.icon}
                    {m.status.label}
                  </div>
                </div>

                {/* Active / Max capacity */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">{m.activeTasks.length}</span>
                  <span className="text-xs text-slate-400 dark:text-zinc-500">/</span>
                  {editing ? (
                    <input
                      type="number" min={1} max={20}
                      value={draft[m.name]}
                      onChange={e => setDraft(prev => ({ ...prev, [m.name]: Number(e.target.value) }))}
                      className="w-12 text-center text-xs font-extrabold rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  ) : (
                    <span className="text-xs font-bold text-slate-700 dark:text-zinc-200">{m.maxCap}</span>
                  )}
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500">tasks</span>
                </div>

                {/* Capacity bar */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400">Capacity</span>
                    <span className="text-[10px] font-extrabold text-slate-700 dark:text-zinc-200">{m.capacityRate}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${m.status.bar}`}
                      style={{ width: `${Math.min(100, m.capacityRate)}%` }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 shrink-0 text-right">
                  <div>
                    <div className="text-xs font-extrabold text-slate-800 dark:text-zinc-100">{m.completionPct}%</div>
                    <div className="text-[10px] text-slate-400 dark:text-zinc-500">completion</div>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-800 dark:text-zinc-100">{m.priorityLoad}</div>
                    <div className="text-[10px] text-slate-400 dark:text-zinc-500">priority pts</div>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-800 dark:text-zinc-100">{m.completedTasks.length}</div>
                    <div className="text-[10px] text-slate-400 dark:text-zinc-500">completed</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
