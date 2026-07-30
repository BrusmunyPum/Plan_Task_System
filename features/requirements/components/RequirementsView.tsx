"use client";

import React, { useState } from 'react';
import {
  Plus, Trash2, ClipboardList, Building2, Users as UsersIcon,
  Settings, Database, Edit3, Check, X
} from 'lucide-react';
import { initialTasks, Task } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface Requirement {
  id: string;
  title: string;
  description: string;
  type: 'business' | 'user' | 'functional' | 'technical';
  priority: 'low' | 'medium' | 'high' | 'critical';
  linkedTaskIds: string[];
  createdAt: string;
}

const typeIcons: Record<string, React.ReactNode> = {
  business:   <Building2 className="w-4 h-4" />,
  user:       <UsersIcon className="w-4 h-4" />,
  functional: <Settings className="w-4 h-4" />,
  technical:  <Database className="w-4 h-4" />,
};

const typeOptions = [
  { value: 'business',   label: 'Business',   color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800' },
  { value: 'user',       label: 'User',        color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300 border border-teal-200 dark:border-teal-800' },
  { value: 'functional', label: 'Functional',  color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800' },
  { value: 'technical',  label: 'Technical',   color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800' },
];

const priorityOptions = [
  { value: 'low',      label: 'Low',      color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' },
  { value: 'medium',   label: 'Medium',   color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300' },
  { value: 'high',     label: 'High',     color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300' },
  { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' },
];

const initialRequirements: Requirement[] = [
  { id: 'REQ-001', title: 'Reduce project delays and improve cross-team visibility', description: 'Defines the business problem: delivery delays across multi-team projects and the need for a centralized tracking system.', type: 'business', priority: 'high', linkedTaskIds: ['TSK-01', 'TSK-04'], createdAt: '2026-06-20' },
  { id: 'REQ-002', title: 'Project manager needs to view team availability and overdue tasks', description: 'A project manager must be able to see which team members are overloaded and which tasks are past their deadline.', type: 'user', priority: 'high', linkedTaskIds: ['TSK-07'], createdAt: '2026-06-21' },
  { id: 'REQ-003', title: 'System shall render interactive task tree with status filters', description: 'The dashboard must display all tasks in a filterable, groupable table/kanban view with real-time status updates.', type: 'functional', priority: 'medium', linkedTaskIds: ['TSK-04', 'TSK-07', 'TSK-08'], createdAt: '2026-06-22' },
  { id: 'REQ-004', title: 'Dashboard API response time under 500ms', description: 'All data-fetching API calls must respond within 500ms under standard load conditions.', type: 'technical', priority: 'medium', linkedTaskIds: [], createdAt: '2026-06-22' },
];

interface RequirementsViewProps {
  tasks?: Task[];
}

const emptyForm: Omit<Requirement, 'id' | 'createdAt'> = {
  title: '',
  description: '',
  type: 'business',
  priority: 'medium',
  linkedTaskIds: [],
};

export default function RequirementsView({ tasks = initialTasks }: RequirementsViewProps) {
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const { query: searchQuery } = useGlobalSearch();
  const [filterType, setFilterType] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = requirements.filter(r => {
    if (filterType !== 'all' && r.type !== filterType) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q);
    }
    return true;
  });

  const getTypeStyle = (type: string) => typeOptions.find(t => t.value === type)?.color || '';
  const getPriorityStyle = (p: string) => priorityOptions.find(x => x.value === p)?.color || '';

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    if (editingId) {
      setRequirements(prev => prev.map(r => r.id === editingId ? { ...r, ...form } : r));
    } else {
      const newReq: Requirement = {
        ...form,
        id: `REQ-${String(requirements.length + 1).padStart(3, '0')}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setRequirements(prev => [newReq, ...prev]);
    }
    setForm(emptyForm);
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (req: Requirement) => {
    setForm({ title: req.title, description: req.description, type: req.type, priority: req.priority, linkedTaskIds: req.linkedTaskIds });
    setEditingId(req.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setRequirements(prev => prev.filter(r => r.id !== id));
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 overflow-y-auto transition-colors select-none font-sans">
      {/* Header */}
      <div className="px-8 max-md:px-4 py-4 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#151518] flex max-md:flex-col max-md:items-stretch items-center justify-between gap-3 shrink-0 shadow-xs">
        <div className="flex items-center gap-3">
          <ClipboardList className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h1 className="font-extrabold text-base text-slate-900 dark:text-zinc-100">Requirements</h1>
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
            {requirements.length} total
          </span>
        </div>
        <div className="flex items-center gap-2 max-md:w-full">
          <button
            onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyForm); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-sm transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add requirement</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 max-md:px-4 py-6 space-y-5">
        {/* Type filter tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {['all', 'business', 'user', 'functional', 'technical'].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all border ${filterType === t ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm' : 'bg-white dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700'}`}
            >
              {t === 'all' ? 'All types' : t}
            </button>
          ))}
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-indigo-200 dark:border-indigo-900 shadow-md p-6 space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-zinc-100">
              {editingId ? 'Edit Requirement' : 'New Requirement'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">Title *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Users must be able to reset their password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={3}
                  placeholder="Describe the requirement in detail..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none"
                />
              </div>
            <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm(p => ({ ...p, type: e.target.value as Requirement['type'] }))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">Priority</label>
                  <select
                    value={form.priority}
                    onChange={e => setForm(p => ({ ...p, priority: e.target.value as Requirement['priority'] }))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    {priorityOptions.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider mb-1 block">Link Tasks (optional)</label>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800">
                  {tasks.map(t => {
                    const linked = form.linkedTaskIds.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setForm(p => ({
                          ...p,
                          linkedTaskIds: linked ? p.linkedTaskIds.filter(id => id !== t.id) : [...p.linkedTaskIds, t.id]
                        }))}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border transition-colors ${linked ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-zinc-700 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-600 hover:border-indigo-400'}`}
                      >
                        {t.id}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800">
              <button onClick={handleCancel} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 transition-colors">
                <X className="w-3.5 h-3.5" /> Cancel
              </button>
              <button onClick={handleSubmit} disabled={!form.title.trim()} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-sm transition-colors">
                <Check className="w-3.5 h-3.5" /> {editingId ? 'Save changes' : 'Add requirement'}
              </button>
            </div>
          </div>
        )}

        {/* Requirements List */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400 dark:text-zinc-500">
              <ClipboardList className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="font-bold text-sm">No requirements found</p>
              <p className="text-xs mt-1">Add your first requirement using the button above</p>
            </div>
          )}
          {filtered.map(req => (
            <div key={req.id} className="bg-white dark:bg-[#1a1a1f] rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-xs hover:shadow-sm transition-shadow group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className={`mt-0.5 flex items-center justify-center w-8 h-8 rounded-xl shrink-0 ${getTypeStyle(req.type)}`}>
                    {typeIcons[req.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-[10px] font-extrabold text-slate-400 dark:text-zinc-500">{req.id}</span>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full capitalize ${getTypeStyle(req.type)}`}>{req.type}</span>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full capitalize ${getPriorityStyle(req.priority)}`}>{req.priority}</span>
                    </div>
                    <div className="font-bold text-sm text-slate-800 dark:text-zinc-100 mb-1">{req.title}</div>
                    {req.description && (
                      <div className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">{req.description}</div>
                    )}
                    {req.linkedTaskIds.length > 0 && (
                      <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">Linked tasks:</span>
                        {req.linkedTaskIds.map(tid => (
                          <span key={tid} className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
                            {tid}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <button onClick={() => handleEdit(req)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-200 transition-colors">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(req.id)} className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 text-slate-400 dark:text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-zinc-800 text-[10px] text-slate-400 dark:text-zinc-500">
                Created: {req.createdAt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
