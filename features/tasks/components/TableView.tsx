"use client";

import React, { useState } from 'react';
import { 
  ChevronDown, 
  MessageSquare, 
  CheckSquare,
  Sparkles,
  TestTube,
  Bug,
  Zap,
  FileText
} from 'lucide-react';
import { Task, statusConfig, typeConfig, priorityPoints } from '@/data/workspace';
import FilterToolbar from '@/features/tasks/components/FilterToolbar';

interface TableViewProps {
  tasks: Task[];
  onTaskClick: (taskId: string) => void;
  onDropdownOpen?: (e: React.MouseEvent, type: string, taskId: string | null) => void;
  onDateChange?: (taskId: string, newDate: string) => void;
  isFilterBarOpen?: boolean;
  groupBy?: string;
  onGroupByChange?: (g: string) => void;
  sortBy?: string;
  onSortByChange?: (s: string) => void;
}

const getTypeIcon = (typeTag?: string) => {
  switch (typeTag) {
    case 'Feature':
      return <Sparkles className="w-3.5 h-3.5 text-blue-500" />;
    case 'Testing':
      return <TestTube className="w-3.5 h-3.5 text-amber-500" />;
    case 'Bug':
      return <Bug className="w-3.5 h-3.5 text-rose-500" />;
    case 'Improvement':
      return <Zap className="w-3.5 h-3.5 text-emerald-500" />;
    default:
      return <FileText className="w-3.5 h-3.5 text-blue-500" />;
  }
};

export default function TableView({
  tasks,
  onTaskClick,
  onDropdownOpen,
  isFilterBarOpen = true,
  groupBy = 'Status category',
  onGroupByChange,
  sortBy = 'Manual sorting',
  onSortByChange
}: TableViewProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  // Sort tasks
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'Name') return a.title.localeCompare(b.title);
    if (sortBy === 'Status') return a.status.localeCompare(b.status);
    if (sortBy === 'Type') return (a.typeTag || '').localeCompare(b.typeTag || '');
    if (sortBy === 'Due date') return (a.date || '').localeCompare(b.date || '');
    if (sortBy === 'Priority') return (priorityPoints[b.priority] || 0) - (priorityPoints[a.priority] || 0);
    if (sortBy === 'Assignee') return a.assignee.localeCompare(b.assignee);
    return 0;
  });

  // Group tasks
  const groupedTasks: Record<string, Task[]> = {};
  if (groupBy === 'Assignee') {
    sortedTasks.forEach(t => {
      const key = t.assignee || 'Unassigned';
      if (!groupedTasks[key]) groupedTasks[key] = [];
      groupedTasks[key].push(t);
    });
  } else if (groupBy === 'Reporter') {
    sortedTasks.forEach(t => {
      const key = t.reporter || 'Unassigned';
      if (!groupedTasks[key]) groupedTasks[key] = [];
      groupedTasks[key].push(t);
    });
  } else if (groupBy === 'Type') {
    sortedTasks.forEach(t => {
      const key = t.typeTag || 'Feature';
      if (!groupedTasks[key]) groupedTasks[key] = [];
      groupedTasks[key].push(t);
    });
  } else if (groupBy === 'Priority') {
    sortedTasks.forEach(t => {
      const key = t.priority ? t.priority.toUpperCase() : 'NONE';
      if (!groupedTasks[key]) groupedTasks[key] = [];
      groupedTasks[key].push(t);
    });
  } else {
    // Default Grouping (Status / Status category)
    groupedTasks['Open tasks'] = sortedTasks;
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 text-slate-900 dark:bg-[#121214] dark:text-zinc-100 overflow-hidden transition-colors select-none font-sans">
      {/* Filter & Group Controls Toolbar */}
      {isFilterBarOpen && (
        <FilterToolbar
          groupBy={groupBy}
          onGroupByChange={(g) => onGroupByChange && onGroupByChange(g)}
          sortBy={sortBy}
          onSortByChange={(s) => onSortByChange && onSortByChange(s)}
        />
      )}

      {/* Main Table Content */}
      <div className="flex-1 overflow-x-auto overflow-y-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-bold text-xs bg-slate-100/80 dark:bg-[#18181c] uppercase tracking-wider">
              <th className="py-3.5 px-6 w-[35%]">Title</th>
              <th className="py-3.5 px-4 w-[14%]">Status</th>
              <th className="py-3.5 px-4 w-[13%]">Type</th>
              <th className="py-3.5 px-4 w-[12%]">Due date</th>
              <th className="py-3.5 px-4 w-[11%]">Priority</th>
              <th className="py-3.5 px-4 w-[17%]">Assignee</th>
              <th className="py-3.5 px-4 w-[18%]">Reporter</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-zinc-800/80 bg-white dark:bg-[#141417]">
            {Object.keys(groupedTasks).map((groupName) => {
              const groupList = groupedTasks[groupName];
              const isCollapsed = collapsedGroups[groupName];

              return (
                <React.Fragment key={groupName}>
                  {/* Group Header Row */}
                  <tr className="bg-slate-100 dark:bg-[#161619] border-y border-slate-200 dark:border-zinc-800">
                    <td colSpan={7} className="py-2.5 px-6">
                      <div className="flex items-center">
                        <button
                          onClick={() => toggleGroup(groupName)}
                          className="flex items-center gap-2.5 font-extrabold text-xs text-slate-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider"
                        >
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 dark:text-zinc-400 transition-transform ${
                              isCollapsed ? '-rotate-90' : ''
                            }`}
                          />
                          <span>{groupName}</span>
                          <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-xs text-slate-700 dark:text-zinc-300 font-extrabold">
                            {groupList.length}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Group Tasks Rows */}
                  {!isCollapsed && groupList.map((task) => {
                    const st = statusConfig[task.status] || {
                      label: task.status,
                      color: 'bg-slate-100 text-slate-800 dark:bg-zinc-800 dark:text-zinc-300 border-slate-300 dark:border-zinc-700',
                    };
                    const typ = typeConfig[task.typeTag || 'Feature'] || typeConfig['Feature'];

                    return (
                      <tr
                        key={task.id}
                        className="hover:bg-slate-100/60 dark:hover:bg-[#1a1a1e] transition-colors group"
                      >
                        {/* Task Title + Type Icon + Tags + Metric Badges (Opens Task Modal) */}
                        <td
                          className="py-4 px-6 cursor-pointer"
                          onClick={() => onTaskClick(task.id)}
                        >
                          <div className="flex items-center gap-2.5 flex-wrap">
                            {/* Type Icon before Title */}
                            <div className="p-1 rounded-md bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/60 shrink-0 flex items-center justify-center">
                              {getTypeIcon(task.typeTag)}
                            </div>

                            <span className="font-bold text-sm text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                              {task.title}
                            </span>

                            {/* Tag badges e.g. Mobile, Web */}
                            {task.tags && task.tags.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-xs text-slate-700 dark:text-zinc-300 font-semibold border border-slate-200 dark:border-zinc-700/60"
                              >
                                {tag}
                              </span>
                            ))}

                            {/* Checklist Metric */}
                            {task.checklistText && (
                              <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded">
                                <CheckSquare className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                                {task.checklistText}
                              </span>
                            )}

                            {/* Comments Metric */}
                            {task.commentCount !== undefined && task.commentCount > 0 && (
                              <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-800/80 px-2 py-0.5 rounded">
                                <MessageSquare className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-400" />
                                {task.commentCount}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Status Badge Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'status', task.id);
                          }}
                        >
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border transition-all hover:opacity-90 ${st.color}`}>
                            <span>{st.label}</span>
                          </div>
                        </td>

                        {/* Requirement Type Badge Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'reqType', task.id);
                          }}
                        >
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold hover:opacity-90 ${typ.bg} ${typ.text}`}>
                            <div className={`w-2 h-2 rounded-full ${typ.text.includes('blue') ? 'bg-blue-500' : typ.text.includes('amber') ? 'bg-amber-500' : typ.text.includes('purple') ? 'bg-purple-500' : 'bg-emerald-500'}`} />
                            <span>{typ.label}</span>
                          </div>
                        </td>

                        {/* Due Date Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'date', task.id);
                          }}
                        >
                          <div className="inline-flex items-center gap-1 text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-medium font-mono hover:bg-slate-200/60 dark:hover:bg-zinc-800 px-2 py-1 rounded-md transition-colors">
                            <span>{task.date || '-'}</span>
                          </div>
                        </td>

                        {/* Priority Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'priority', task.id);
                          }}
                        >
                          <div className="inline-flex items-center gap-1 hover:bg-slate-200/60 dark:hover:bg-zinc-800 px-2 py-1 rounded-md transition-colors">
                            {task.priority === 'medium' ? (
                              <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold text-xs">
                                <span className="font-bold">=</span>
                                <span>Medium</span>
                              </div>
                            ) : task.priority === 'high' || task.priority === 'critical' ? (
                              <div className="flex items-center gap-1 text-rose-600 dark:text-rose-400 font-bold text-xs">
                                <span className="font-bold">▲</span>
                                <span>High</span>
                              </div>
                            ) : (
                              <span className="text-slate-400 dark:text-zinc-500 text-xs font-medium">Low</span>
                            )}
                          </div>
                        </td>

                        {/* Assignee Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'assignee', task.id);
                          }}
                        >
                          <div className="inline-flex items-center gap-2.5 hover:bg-slate-200/60 dark:hover:bg-zinc-800 px-2 py-1 rounded-md transition-colors">
                            <div className={`w-6 h-6 rounded-full ${task.color} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs`}>
                              {task.initials}
                            </div>
                            <span className="text-slate-800 dark:text-zinc-200 text-xs font-semibold truncate">{task.assignee}</span>
                          </div>
                        </td>

                        {/* Reporter Dropdown */}
                        <td
                          data-dropdown-trigger="true"
                          className="py-4 px-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDropdownOpen?.(e, 'reporter', task.id);
                          }}
                        >
                          <div className="inline-flex items-center gap-2.5 hover:bg-slate-200/60 dark:hover:bg-zinc-800 px-2 py-1 rounded-md transition-colors">
                            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                              {task.reporter ? task.reporter.split(' ').map(n => n[0]).join('').substring(0, 2) : 'CK'}
                            </div>
                            <span className="text-slate-700 dark:text-zinc-300 text-xs font-semibold truncate">{task.reporter}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
