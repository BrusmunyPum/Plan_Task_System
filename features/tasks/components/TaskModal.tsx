"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  X, 
  Paperclip, 
  Clock, 
  Tag, 
  Repeat, 
  CheckSquare, 
  Calendar, 
  Plus, 
  Send, 
  Bell, 
  Link as LinkIcon, 
  MoreHorizontal, 
  ChevronDown, 
  Play, 
  Flag,
  Wrench,
  Smile,
  RefreshCw,
  Layers
} from 'lucide-react';
import { 
  Project,
  Task, 
  statusConfig, 
  typeConfig,
  projects,
  teamMembers,
  getInitials,
  getRandomColor
} from '@/data/workspace';

interface SubTaskItem {
  id: string;
  title: string;
  completed: boolean;
  assigneeInitials: string;
}

interface ChatMessage {
  id: string;
  sender: string;
  senderKhmer?: string;
  initials: string;
  avatarColor?: string;
  isMe: boolean;
  text: string;
  timestamp: string;
  imageUrl?: string;
  replyTo?: {
    sender: string;
    text: string;
  };
  isSystemLog?: boolean;
}

function SidebarRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="text-[11px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">{label}</div>
      <div>{children}</div>
    </div>
  );
}

// ─── CREATE TASK MODAL ────────────────────────────────────────────────────────
function CreateTaskModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (task: Task) => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState(projects[0]?.id || 'proj-1');
  const [typeTag, setTypeTag] = useState<Task['typeTag']>('Feature');
  const [status, setStatus] = useState('New task');
  const [assignee, setAssignee] = useState('Brusmuny Pum (Me)');
  const [dueDate, setDueDate] = useState('');
  const [estimatedHours, setEstimatedHours] = useState(0);
  const [priority, setPriority] = useState<Task['priority']>('none');
  const [reporter] = useState('Brusmuny Pum (Me)');

  // Dropdown states
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const currentProject = projects.find((p: Project) => p.id === projectId) || projects[0];

  const typeOptions: Task['typeTag'][] = ['Feature', 'Testing', 'Bug', 'Improvement', 'Request Re...'];
  const statusOptions = ['New task', 'Confirmed', 'In Progress', 'Unconfirmed', 'Request Re...'];
  const priorityOptions: Task['priority'][] = ['none', 'low', 'medium', 'high', 'critical'];

  const priorityColor: Record<string, string> = {
    none: 'text-slate-500 dark:text-zinc-400',
    low: 'text-emerald-600 dark:text-emerald-400',
    medium: 'text-amber-600 dark:text-amber-400',
    high: 'text-rose-600 dark:text-rose-400',
    critical: 'text-red-700 dark:text-red-400',
  };

  const typeColors: Record<string, string> = {
    'Feature':      'bg-blue-500',
    'Testing':      'bg-amber-500',
    'Bug':          'bg-purple-500',
    'Improvement':  'bg-emerald-500',
    'Request Re...':'bg-cyan-500',
  };

  const handleCreate = () => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: `TSK-${Date.now()}`,
      projectId,
      title: title.trim(),
      description,
      status,
      priority,
      reqType: 'task',
      typeTag,
      assignee,
      reporter,
      initials: getInitials(assignee),
      color: getRandomColor(assignee),
      date: dueDate || new Date().toISOString().slice(0, 10),
      estimatedTime: estimatedHours > 0 ? `${estimatedHours}h` : '-',
      comments: [],
    };
    onSave(newTask);
    onClose();
  };

  const toggleDropdown = (name: string) =>
    setOpenDropdown(prev => (prev === name ? null : name));

  const closeAll = () => setOpenDropdown(null);

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 max-sm:p-2 font-sans"
      onClick={(e) => { if (e.target === e.currentTarget) { closeAll(); onClose(); } }}
    >
      <div
        className="bg-white text-slate-900 dark:bg-[#1e1e24] dark:text-white rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 w-full max-w-3xl overflow-hidden flex flex-col max-md:max-h-[calc(100dvh-1rem)] transition-colors"
        style={{ maxHeight: '90vh' }}
        onClick={closeAll}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 max-sm:px-4 pt-6 max-sm:pt-4 pb-2 shrink-0 bg-white dark:bg-[#1e1e24]">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">Create task</h2>
          <button
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Set repeats
          </button>
        </div>

        {/* ── Body ── */}
        <div className="flex flex-1 overflow-hidden min-h-0 max-md:flex-col max-md:overflow-y-auto">
          {/* Left panel */}
          <div className="flex-1 flex flex-col px-6 max-sm:px-4 py-4 overflow-y-auto min-h-0 space-y-4 max-md:flex-none max-md:overflow-visible">
            {/* Task name */}
            <input
              autoFocus
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Task name"
              className="w-full bg-slate-50 dark:bg-[#2a2a34] text-slate-900 dark:text-white text-sm font-semibold placeholder-slate-400 dark:placeholder-zinc-500 border border-slate-200 dark:border-[#3d3d4d] focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 transition-colors"
            />

            {/* Description */}
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Task description"
              rows={8}
              className="w-full bg-slate-50 dark:bg-[#2a2a34] text-slate-900 dark:text-white text-sm font-medium placeholder-slate-400 dark:placeholder-zinc-500 border border-slate-200 dark:border-[#3d3d4d] focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 transition-colors resize-none leading-relaxed"
            />

            {/* Action row */}
            <div className="flex items-center gap-2 flex-wrap">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#2a2a34] hover:bg-slate-200 dark:hover:bg-[#33333f] border border-slate-200 dark:border-[#3d3d4d] text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold transition-colors">
                <CheckSquare className="w-3.5 h-3.5" />
                Add subtask
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#2a2a34] hover:bg-slate-200 dark:hover:bg-[#33333f] border border-slate-200 dark:border-[#3d3d4d] text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold transition-colors">
                <Paperclip className="w-3.5 h-3.5" />
                Attach file
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#2a2a34] hover:bg-slate-200 dark:hover:bg-[#33333f] border border-slate-200 dark:border-[#3d3d4d] text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold transition-colors">
                <Tag className="w-3.5 h-3.5" />
                Add tag
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-px max-md:w-full max-md:h-px bg-slate-200 dark:bg-white/10 shrink-0" />

          {/* Right sidebar */}
          <div className="w-52 max-md:w-full shrink-0 flex flex-col max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1 px-5 max-sm:px-4 py-5 overflow-y-auto max-md:overflow-visible space-y-5 max-md:space-y-0 max-md:gap-5 bg-slate-50 dark:bg-[#1a1a20]">
            {/* Create in */}
            <SidebarRow label="Create in">
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); toggleDropdown('project'); }}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white hover:opacity-80 transition-opacity"
                >
                  <div className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[9px] font-extrabold flex items-center justify-center shrink-0">
                    {currentProject.name.slice(0, 1)}
                  </div>
                  <span className="truncate">{currentProject.name}</span>
                </button>
                {openDropdown === 'project' && (
                  <div onClick={e => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-44 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-10 py-1 overflow-hidden">
                    {projects.map((p: Project) => (
                      <button
                        key={p.id}
                        onClick={() => { setProjectId(p.id); closeAll(); }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors ${p.id === projectId ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10'}`}
                      >
                        <div className={`w-4 h-4 rounded ${p.color} text-[8px] text-white font-extrabold flex items-center justify-center`}>{p.name[0]}</div>
                        {p.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </SidebarRow>

            {/* Type */}
            <SidebarRow label="Type">
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); toggleDropdown('type'); }}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white hover:opacity-80 transition-opacity"
                >
                  <div className={`w-4 h-4 rounded-sm ${typeColors[typeTag || 'Feature']} shrink-0`} />
                  <span>{typeTag}</span>
                </button>
                {openDropdown === 'type' && (
                  <div onClick={e => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-40 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-10 py-1 overflow-hidden">
                    {typeOptions.map(t => (
                      <button key={t} onClick={() => { setTypeTag(t); closeAll(); }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors ${t === typeTag ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10'}`}>
                        <div className={`w-3.5 h-3.5 rounded-sm ${typeColors[t || 'Feature']}`} />
                        {t}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </SidebarRow>

            {/* Status */}
            <SidebarRow label="Status">
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); toggleDropdown('status'); }}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white hover:opacity-80 transition-opacity"
                >
                  <div className="w-4 h-4 rounded bg-slate-600 flex items-center justify-center">
                    <Layers className="w-2.5 h-2.5 text-slate-300" />
                  </div>
                  <span>{status}</span>
                </button>
                {openDropdown === 'status' && (
                  <div onClick={e => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-44 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-10 py-1 overflow-hidden">
                    {statusOptions.map(s => (
                      <button key={s} onClick={() => { setStatus(s); closeAll(); }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold transition-colors ${s === status ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </SidebarRow>

            {/* Assignee */}
            <SidebarRow label="Assignee">
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); toggleDropdown('assignee'); }}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white hover:opacity-80 transition-opacity"
                >
                  <div className={`w-5 h-5 rounded-full ${getRandomColor(assignee)} text-white text-[9px] font-extrabold flex items-center justify-center shrink-0`}>
                    {getInitials(assignee)}
                  </div>
                  <span className="truncate max-w-[100px]">{assignee.replace(' (Me)', '')}</span>
                </button>
                {openDropdown === 'assignee' && (
                  <div onClick={e => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-10 py-1 overflow-hidden max-h-48 overflow-y-auto">
                    {teamMembers.map((m: string) => (
                      <button key={m} onClick={() => { setAssignee(m); closeAll(); }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors ${m === assignee ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-700 dark:text-blue-300' : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10'}`}>
                        <div className={`w-4 h-4 rounded-full ${getRandomColor(m)} text-white text-[8px] font-bold flex items-center justify-center shrink-0`}>
                          {getInitials(m)}
                        </div>
                        <span className="truncate">{m.replace(' (Me)', '')}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </SidebarRow>

            {/* Schedule */}
            <SidebarRow label="Schedule this task for">
              <button className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white hover:opacity-80 transition-opacity">
                <Calendar className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
                <span>Today</span>
              </button>
            </SidebarRow>

            {/* Estimated time */}
            <SidebarRow label="Estimated time">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
                <input
                  type="number"
                  min={0}
                  value={estimatedHours}
                  onChange={e => setEstimatedHours(Number(e.target.value))}
                  className="w-12 bg-transparent text-slate-800 dark:text-white text-xs font-semibold focus:outline-none border-b border-slate-300 dark:border-[#444] focus:border-blue-500 text-center"
                />
                <span className="text-slate-500 dark:text-zinc-400 text-xs">h</span>
              </div>
            </SidebarRow>

            {/* Due date */}
            <SidebarRow label="Due date">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400 dark:text-zinc-400 shrink-0" />
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-800 dark:text-white focus:outline-none border-b border-slate-300 dark:border-[#444] focus:border-blue-500 w-full"
                  placeholder="No due date"
                />
              </div>
            </SidebarRow>

            {/* Priority */}
            <SidebarRow label="Priority">
              <div className="relative">
                <button
                  onClick={e => { e.stopPropagation(); toggleDropdown('priority'); }}
                  className={`text-xs font-semibold capitalize hover:opacity-80 transition-opacity ${priorityColor[priority]}`}
                >
                  {priority === 'none' ? 'None' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                </button>
                {openDropdown === 'priority' && (
                  <div onClick={e => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-36 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-10 py-1 overflow-hidden">
                    {priorityOptions.map(p => (
                      <button key={p} onClick={() => { setPriority(p); closeAll(); }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold capitalize transition-colors ${p === priority ? 'bg-blue-50 dark:bg-blue-600/30' : 'hover:bg-slate-100 dark:hover:bg-white/10'} ${priorityColor[p]}`}>
                        {p === 'none' ? 'None' : p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </SidebarRow>

            {/* Reporter */}
            <SidebarRow label="Reporter">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-white">
                <div className={`w-5 h-5 rounded-full ${getRandomColor(reporter)} text-white text-[9px] font-extrabold flex items-center justify-center shrink-0`}>
                  {getInitials(reporter)}
                </div>
                <span className="truncate">{reporter.replace(' (Me)', '')}</span>
              </div>
            </SidebarRow>
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 px-6 max-sm:px-4 py-4 border-t border-slate-200 dark:border-white/10 shrink-0 bg-slate-50 dark:bg-[#1a1a20]">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!title.trim()}
            className="px-5 py-2 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-500 dark:bg-[#2d2d3a] dark:hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors shadow-sm"
          >
            Create task
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export default function TaskModal({ 
  isOpen, 
  onClose, 
  task,
  onSave
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  task: Task | null;
  onSave: (task: Task) => void;
}) {
  const [formData, setFormData] = useState<Partial<Task>>(() => task ?? {});
  const [chatInput, setChatInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Subtasks state
  const [subtasks, setSubtasks] = useState<SubTaskItem[]>([
    { id: 'sub-1', title: 'App', completed: true, assigneeInitials: 'B' },
    { id: 'sub-2', title: 'Web', completed: true, assigneeInitials: 'B' },
    { id: 'sub-3', title: 'web on mobile phone', completed: true, assigneeInitials: 'B' }
  ]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);

  // Accordion toggles
  const [isSubtasksOpen, setIsSubtasksOpen] = useState(true);
  const [isScheduledWorkOpen, setIsScheduledWorkOpen] = useState(true);

  // Dropdown toggle state inside task detail
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleUpdateAttribute = <K extends keyof Task>(field: K, value: Task[K]) => {
    if (!task) return;
    const updatedData = { ...formData, [field]: value };
    if (field === 'assignee') {
      const assigneeName = String(value);
      updatedData.initials = getInitials(assigneeName);
      updatedData.color = getRandomColor(assigneeName);
    }
    setFormData(updatedData);
    onSave({ ...task, ...updatedData } as Task);
    setOpenDropdown(null);
  };

  // Chat Messages
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'Choeng Kimlay',
      senderKhmer: 'Choeng Kimlay',
      initials: 'CK',
      avatarColor: 'bg-blue-600',
      isMe: false,
      text: 'Is it online?',
      timestamp: '9:45 AM'
    },
    {
      id: 'msg-2',
      sender: 'Choeng Kimlay',
      senderKhmer: 'Choeng Kimlay',
      initials: 'CK',
      avatarColor: 'bg-blue-600',
      isMe: false,
      text: 'I logout and login and it is still empty',
      timestamp: '9:46 AM',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=60'
    },
    {
      id: 'msg-3',
      sender: 'Choeng Kimlay',
      senderKhmer: 'Choeng Kimlay',
      initials: 'CK',
      avatarColor: 'bg-blue-600',
      isMe: false,
      text: "Let's make sure it is online first and then request review",
      timestamp: '9:47 AM'
    },
    {
      id: 'log-1',
      sender: 'Choeng Kimlay',
      senderKhmer: 'Choeng Kimlay',
      initials: 'CK',
      isMe: false,
      text: 'changed status to ✔ Completed',
      timestamp: '9:48 AM',
      isSystemLog: true
    },
    {
      id: 'log-2',
      sender: 'Choeng Kimlay',
      senderKhmer: 'Choeng Kimlay',
      initials: 'CK',
      isMe: false,
      text: 'changed status to 🔄 Re-Open',
      timestamp: '9:48 AM',
      isSystemLog: true
    },
    {
      id: 'log-3',
      sender: 'Brusmuny Pum (Me)',
      senderKhmer: 'Brusmuny Pum (Me)',
      initials: 'B',
      isMe: true,
      text: 'changed status to 🔍 Request Review',
      timestamp: '2:47 PM',
      isSystemLog: true
    },
    {
      id: 'msg-4',
      sender: 'Brusmuny Pum (Me)',
      senderKhmer: 'Brusmuny Pum (Me)',
      initials: 'B',
      isMe: true,
      text: 'Noted b',
      timestamp: '2:48 PM',
      replyTo: {
        sender: 'Choeng Kimlay',
        text: "Let's make sure it is online first and then request review"
      }
    },
    {
      id: 'msg-5',
      sender: 'Brusmuny Pum (Me)',
      senderKhmer: 'Brusmuny Pum (Me)',
      initials: 'B',
      isMe: true,
      text: 'before it fail deploy b, please check it again b',
      timestamp: '2:48 PM'
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  // ── NEW TASK: show Create Task UI ──────────────────────────────────────────
  if (!task) {
    return <CreateTaskModal onClose={onClose} onSave={onSave} />;
  }

  // ── EXISTING TASK: show full detail/edit view ──────────────────────────────

  const handleToggleSubtask = (subId: string) => {
    setSubtasks(prev => prev.map(s => s.id === subId ? { ...s, completed: !s.completed } : s));
  };

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;
    setSubtasks(prev => [
      ...prev, 
      { id: `sub-${Date.now()}`, title: newSubtaskTitle.trim(), completed: false, assigneeInitials: 'B' }
    ]);
    setNewSubtaskTitle('');
    setIsAddingSubtask(false);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'Brusmuny Pum (Me)',
      senderKhmer: 'Brusmuny Pum (Me)',
      initials: 'B',
      isMe: true,
      text: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setChatInput('');
  };

  const st = statusConfig[formData.status || 'Confirmed'] || statusConfig['Confirmed'];
  const typ = typeConfig[formData.typeTag || 'Feature'] || typeConfig['Feature'];

  return (

    <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 max-sm:p-2 sm:p-6 transition-colors font-sans select-none">
      <div className="bg-white dark:bg-[#18181c] text-slate-900 dark:text-zinc-100 rounded-2xl shadow-2xl border border-slate-200 dark:border-zinc-800 w-full max-w-6xl h-[90vh] max-sm:h-[calc(100dvh-1rem)] flex max-lg:flex-col overflow-hidden max-lg:overflow-y-auto">
        {/* ------------------------------------------------------------------ */}
        {/* LEFT PANEL: Task Attributes, Details, Subtasks & Scheduled Work   */}
        {/* ------------------------------------------------------------------ */}
        <div className="flex-1 flex flex-col h-full max-lg:h-auto max-lg:min-h-full max-lg:flex-none border-r border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#18181c] overflow-y-auto transition-colors">
          {/* Left Panel Top Header — Fixed Height h-14 for Exact Height Alignment */}
          <div className="h-14 px-6 max-sm:px-4 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between shrink-0 bg-white dark:bg-[#18181c]">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-zinc-400">
              <span>Digital Team</span>
              <span>/</span>
              <span className="text-slate-800 dark:text-zinc-200 font-extrabold">CCN</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 dark:text-zinc-400">
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-800 dark:hover:text-white transition-colors" title="More options">
                <MoreHorizontal className="w-4 h-4" />
              </button>
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-800 dark:hover:text-white transition-colors" title="Copy link">
                <LinkIcon className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-800 dark:hover:text-white transition-colors" title="Close dialog">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-6 max-sm:p-4 space-y-6 flex-1 overflow-y-auto">
            {/* Task Title */}
            <div>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData((prev: Partial<Task>) => ({ ...prev, title: e.target.value }))}
                className="w-full text-xl font-extrabold bg-transparent border-none text-slate-900 dark:text-white focus:outline-none tracking-tight placeholder-slate-400 dark:placeholder-zinc-500"
                placeholder="Task Title..."
              />
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-y-3.5 gap-x-6 text-xs max-w-lg">
              {/* Status */}
              <div className="flex items-center gap-3 relative">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Status</span>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(prev => prev === 'status' ? null : 'status')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border transition-all hover:opacity-90 cursor-pointer ${st.color}`}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>{st.label}</span>
                  <ChevronDown className="w-3 h-3 ml-1 opacity-60" />
                </button>
                {openDropdown === 'status' && (
                  <div className="absolute top-full left-24 mt-1 w-44 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 overflow-hidden">
                    {Object.keys(statusConfig).map((sKey) => {
                      const item = statusConfig[sKey];
                      return (
                        <button
                          key={sKey}
                          type="button"
                          onClick={() => handleUpdateAttribute('status', sKey)}
                          className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${
                            (formData.status || task.status) === sKey ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-600 dark:text-blue-300 font-bold' : 'text-slate-700 dark:text-[#ccc]'
                          }`}
                        >
                          <div className={`w-2.5 h-2.5 rounded-full ${item.color.split(' ')[0]}`} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Type */}
              <div className="flex items-center gap-3 relative">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Type</span>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(prev => prev === 'type' ? null : 'type')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all hover:opacity-90 cursor-pointer ${typ.bg} ${typ.text}`}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>{typ.label}</span>
                  <ChevronDown className="w-3 h-3 ml-1 opacity-60" />
                </button>
                {openDropdown === 'type' && (
                  <div className="absolute top-full left-24 mt-1 w-40 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 overflow-hidden">
                    {(Object.keys(typeConfig) as NonNullable<Task['typeTag']>[]).map((tKey) => {
                      const item = typeConfig[tKey];
                      return (
                        <button
                          key={tKey}
                          type="button"
                          onClick={() => handleUpdateAttribute('typeTag', tKey)}
                          className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${
                            (formData.typeTag || task.typeTag) === tKey ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-600 dark:text-blue-300 font-bold' : 'text-slate-700 dark:text-[#ccc]'
                          }`}
                        >
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${item.bg} ${item.text}`}>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Due Date */}
              <div className="flex items-center gap-3">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Due date</span>
                <div className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-200 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400 shrink-0" />
                  <input
                    type="date"
                    value={formData.date || ''}
                    onChange={(e) => handleUpdateAttribute('date', e.target.value)}
                    className="bg-transparent text-xs font-semibold focus:outline-none border-b border-slate-200 dark:border-zinc-700 focus:border-blue-500 text-slate-800 dark:text-zinc-200 cursor-pointer"
                  />
                </div>
              </div>

              {/* Assignee */}
              <div className="flex items-center gap-3 relative">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Assignee</span>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(prev => prev === 'assignee' ? null : 'assignee')}
                  className="flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-zinc-800/80 px-2 py-1 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-zinc-700"
                >
                  <div className={`w-5 h-5 rounded-full ${formData.color || getRandomColor(formData.assignee || '')} text-white font-bold text-[10px] flex items-center justify-center shrink-0`}>
                    {formData.initials || getInitials(formData.assignee || 'Sokhchhay Long')}
                  </div>
                  <span className="font-bold text-slate-800 dark:text-zinc-200">{formData.assignee || 'Sokhchhay Long'}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {openDropdown === 'assignee' && (
                  <div className="absolute top-full left-24 mt-1 w-48 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 overflow-hidden max-h-48 overflow-y-auto">
                    {teamMembers.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => handleUpdateAttribute('assignee', m)}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${
                          formData.assignee === m ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-600 dark:text-blue-300 font-bold' : 'text-slate-700 dark:text-[#ccc]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full ${getRandomColor(m)} text-white text-[8px] font-bold flex items-center justify-center shrink-0`}>
                          {getInitials(m)}
                        </div>
                        <span className="truncate">{m}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reporter */}
              <div className="flex items-center gap-3 relative">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Reporter</span>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(prev => prev === 'reporter' ? null : 'reporter')}
                  className="flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-zinc-800/80 px-2 py-1 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-zinc-700"
                >
                  <div className={`w-5 h-5 rounded-full ${getRandomColor(formData.reporter || '')} text-white font-bold text-[10px] flex items-center justify-center shrink-0`}>
                    {getInitials(formData.reporter || 'Choeng Kimlay')}
                  </div>
                  <span className="font-bold text-slate-800 dark:text-zinc-200">{formData.reporter || 'Choeng Kimlay'}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {openDropdown === 'reporter' && (
                  <div className="absolute top-full left-24 mt-1 w-48 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 overflow-hidden max-h-48 overflow-y-auto">
                    {teamMembers.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => handleUpdateAttribute('reporter', m)}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center gap-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${
                          formData.reporter === m ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-600 dark:text-blue-300 font-bold' : 'text-slate-700 dark:text-[#ccc]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full ${getRandomColor(m)} text-white text-[8px] font-bold flex items-center justify-center shrink-0`}>
                          {getInitials(m)}
                        </div>
                        <span className="truncate">{m}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Estimated Time */}
              <div className="flex items-center gap-3">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Estimated time</span>
                <div className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-200 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                  <input
                    type="text"
                    value={formData.estimatedTime || '0h'}
                    onChange={(e) => handleUpdateAttribute('estimatedTime', e.target.value)}
                    className="w-12 bg-transparent text-xs font-semibold focus:outline-none border-b border-slate-200 dark:border-zinc-700 focus:border-blue-500 text-slate-800 dark:text-zinc-200 text-center"
                  />
                </div>
              </div>

              {/* Priority */}
              <div className="flex items-center gap-3 relative">
                <span className="w-24 font-bold text-slate-500 dark:text-zinc-400">Priority</span>
                <button
                  type="button"
                  onClick={() => setOpenDropdown(prev => prev === 'priority' ? null : 'priority')}
                  className="flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800/80 px-2 py-1 rounded-lg transition-colors cursor-pointer capitalize font-bold text-xs border border-transparent hover:border-slate-200 dark:hover:border-zinc-700"
                >
                  <span className={formData.priority === 'high' || formData.priority === 'critical' ? 'text-rose-500' : formData.priority === 'medium' ? 'text-amber-500' : formData.priority === 'low' ? 'text-emerald-500' : 'text-slate-400'}>
                    {formData.priority ? formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1) : 'None'}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {openDropdown === 'priority' && (
                  <div className="absolute top-full left-24 mt-1 w-36 bg-white dark:bg-[#2a2a38] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 overflow-hidden">
                    {(['none', 'low', 'medium', 'high', 'critical'] as Task['priority'][]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => handleUpdateAttribute('priority', p)}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold capitalize transition-colors hover:bg-slate-100 dark:hover:bg-white/10 ${
                          formData.priority === p ? 'bg-blue-50 dark:bg-blue-600/30 text-blue-600 dark:text-blue-300 font-bold' : 'text-slate-700 dark:text-[#ccc]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Action Pills Row */}
            <div className="flex items-center gap-2 flex-wrap text-xs font-bold pt-2 border-t border-slate-200 dark:border-zinc-800">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors border border-slate-200 dark:border-zinc-700">
                <Paperclip className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                <span>Attach file</span>
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors border border-slate-200 dark:border-zinc-700">
                <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                <span>Start timer</span>
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors border border-slate-200 dark:border-zinc-700">
                <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                <span>Log time</span>
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors border border-slate-200 dark:border-zinc-700">
                <Tag className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                <span>Add tag</span>
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 transition-colors border border-slate-200 dark:border-zinc-700">
                <Repeat className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                <span>Repeat task</span>
              </button>
            </div>

            {/* Description Section */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                <CheckSquare className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
                <span>Description</span>
              </div>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData((prev: Partial<Task>) => ({ ...prev, description: e.target.value }))}
                rows={2}
                placeholder="Task description"
                className="w-full text-xs font-semibold bg-transparent border-none text-slate-800 dark:text-zinc-200 placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none resize-none"
              />
            </div>

            {/* Subtasks Accordion Section */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-zinc-800">
              <button
                onClick={() => setIsSubtasksOpen(!isSubtasksOpen)}
                className="w-full flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-zinc-200"
              >
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Subtasks</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-[11px] font-extrabold text-slate-700 dark:text-zinc-400">
                    {subtasks.length}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-zinc-400 transition-transform ${isSubtasksOpen ? '' : '-rotate-90'}`} />
              </button>

              {isSubtasksOpen && (
                <div className="space-y-2 pl-2">
                  {subtasks.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between py-1.5 px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={sub.completed}
                          onChange={() => handleToggleSubtask(sub.id)}
                          className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
                        />
                        <span className={`text-xs font-bold ${sub.completed ? 'line-through text-slate-400 dark:text-zinc-400' : 'text-slate-800 dark:text-zinc-200'}`}>
                          {sub.title}
                        </span>
                      </div>
                      <div className="w-5 h-5 rounded-full bg-cyan-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                        {sub.assigneeInitials}
                      </div>
                    </div>
                  ))}

                  {isAddingSubtask ? (
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
                        placeholder="Subtask name..."
                        className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-900 dark:text-zinc-200 focus:outline-none"
                        autoFocus
                      />
                      <button onClick={handleAddSubtask} className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold">Add</button>
                      <button onClick={() => setIsAddingSubtask(false)} className="px-2 py-1.5 text-slate-500 dark:text-zinc-400 text-xs font-bold">Cancel</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsAddingSubtask(true)}
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 pt-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add subtask</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Scheduled Work Section */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-zinc-800">
              <button
                onClick={() => setIsScheduledWorkOpen(!isScheduledWorkOpen)}
                className="w-full flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-zinc-200"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Scheduled work</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-[11px] font-extrabold text-slate-700 dark:text-zinc-400">1</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 dark:text-zinc-400 transition-transform ${isScheduledWorkOpen ? '' : '-rotate-90'}`} />
              </button>

              {isScheduledWorkOpen && (
                <div className="space-y-2 pl-2">
                  <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-slate-100/70 dark:bg-zinc-800/40 border border-slate-200 dark:border-zinc-800 text-xs font-bold">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 dark:text-zinc-400 font-extrabold uppercase block">Jun</span>
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">22</span>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-cyan-600 text-white font-bold text-xs flex items-center justify-center">
                        B
                      </div>
                      <span className="text-slate-400 dark:text-zinc-400 font-medium">-</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-slate-200/80 dark:bg-zinc-800 px-3 py-1 rounded-lg text-blue-600 dark:text-blue-400 font-mono font-bold">
                        <Play className="w-3.5 h-3.5 fill-blue-600 dark:fill-blue-400" />
                        <span>00:00:00</span>
                      </div>
                      <Flag className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
                    </div>
                  </div>

                  <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 pt-1 transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Schedule more work</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* RIGHT PANEL: Clean Live Conversation Chat Thread                  */}
        {/* ------------------------------------------------------------------ */}
        <div className="w-[440px] max-lg:w-full flex flex-col h-full max-lg:h-[70vh] bg-slate-100/90 dark:bg-[#121620] shrink-0 border-l border-slate-200 dark:border-zinc-800 transition-colors">
          {/* Right Panel Top Header — Fixed Height h-14 Aligning Perfectly with Left Header */}
          <div className="h-14 px-5 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between shrink-0 bg-slate-100/80 dark:bg-[#151518]">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-zinc-200">
              <Bell className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
              <span>Following</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-400 font-bold text-[11px]">2 followers</span>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs font-medium">
            {messages.map((m) => {
              if (m.isSystemLog) {
                return (
                  <div key={m.id} className="text-center my-2 text-[11px] text-slate-500 dark:text-zinc-400 font-semibold leading-relaxed">
                    <span>{m.senderKhmer || m.sender}</span>{' '}
                    <span>{m.text}</span>{' '}
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono ml-1">{m.timestamp}</span>
                  </div>
                );
              }

              if (m.isMe) {
                return (
                  <div key={m.id} className="flex flex-col items-end space-y-1.5 my-1">
                    {/* Reply quote card if present */}
                    {m.replyTo && (
                      <div className="bg-slate-200/90 dark:bg-[#1e2738] border-l-4 border-blue-500 p-2 rounded-r-xl max-w-[85%] text-left text-[11px]">
                        <div className="font-extrabold text-blue-600 dark:text-blue-400">{m.replyTo.sender}</div>
                        <div className="text-slate-600 dark:text-zinc-300 line-clamp-2">{m.replyTo.text}</div>
                      </div>
                    )}

                    {/* Outgoing Blue Bubble */}
                    <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-xs max-w-[85%] shadow-sm leading-relaxed text-left">
                      <p className="font-semibold text-xs whitespace-pre-line">{m.text}</p>
                      <div className="text-[10px] text-blue-200 text-right mt-1 font-mono font-semibold">
                        {m.timestamp}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={m.id} className="flex gap-2.5 items-start my-1.5">
                  {/* Sender Profile Avatar */}
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                    {m.initials}
                  </div>

                  {/* Incoming Message Bubble */}
                  <div className="bg-white dark:bg-[#1c2230] border border-slate-200 dark:border-zinc-700/60 p-3.5 rounded-2xl rounded-tl-xs max-w-[85%] shadow-xs space-y-1.5 text-slate-800 dark:text-zinc-200">
                    <div className="font-extrabold text-xs text-blue-600 dark:text-blue-400">
                      {m.senderKhmer || m.sender}
                    </div>

                    {/* Image Attachment Preview if present */}
                    {m.imageUrl && (
                      <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-700 my-1 h-36">
                        <Image
                          src={m.imageUrl}
                          alt="Task attachment preview"
                          fill
                          sizes="(max-width: 768px) 80vw, 420px"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <p className="font-medium text-xs whitespace-pre-line leading-relaxed">{m.text}</p>

                    <div className="text-[10px] text-slate-400 dark:text-zinc-400 text-right font-mono font-semibold pt-0.5">
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input Bar Matching Reference UI (+ Type a comment... Smile Circular Blue Send Button) */}
          <div className="p-3.5 border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#181c28] shrink-0">
            <form onSubmit={handleSendChat} className="flex items-center gap-2 bg-slate-100 dark:bg-[#1c2230] border border-slate-200 dark:border-zinc-700/80 rounded-2xl px-3.5 py-2.5 shadow-xs">
              <button type="button" className="text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-200 p-1" title="Add attachment">
                <Plus className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a comment..."
                className="flex-1 bg-transparent border-none text-xs text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none font-medium"
              />
              <button type="button" className="text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-200 p-1" title="Emoji">
                <Smile className="w-4 h-4" />
              </button>
              <button type="submit" className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition-all shadow-sm active:scale-95 flex items-center justify-center shrink-0" title="Send">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
