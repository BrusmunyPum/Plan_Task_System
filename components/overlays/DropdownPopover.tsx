"use client";

import React from 'react';
import * as Icons from 'lucide-react';
import Icon from '@/components/ui/Icon';
import { 
  projects, 
  statusConfig, 
  priorityConfig, 
  typeConfig,
  Task,
  TaskType,
  teamMembers, 
  getInitials, 
  getRandomColor 
} from '@/data/workspace';

interface DropdownConfig {
  type: string;
  taskId: string | null;
  top: number;
  left: number;
  origin: string;
}

interface DropdownPopoverProps {
  config: DropdownConfig;
  currentProjectId: string;
  onSelectProject: (projectId: string) => void;
  onUpdateAttribute: <K extends keyof import('@/data/workspace').Task>(
    taskId: string,
    field: K,
    value: import('@/data/workspace').Task[K],
  ) => void;
  onUpdateAssignee: (taskId: string, name: string) => void;
}

/**
 * DropdownPopover Component
 * 
 * Renders positioned popup dropdown menus for switching projects, updating 
 * status, changing priority, picking requirement types, or reassigning team members.
 */
export default function DropdownPopover({
  config,
  currentProjectId,
  onSelectProject,
  onUpdateAttribute,
  onUpdateAssignee,
}: DropdownPopoverProps) {
  return (
    <div
      data-dropdown-popover="true"
      className="fixed z-[100] bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-2xl py-1.5 min-w-[200px] text-sm transform transition-all duration-150 max-h-[260px] overflow-y-auto"
      style={{
        top: config.origin === 'bottom left' ? undefined : config.top,
        bottom: config.origin === 'bottom left' ? window.innerHeight - config.top - 8 : undefined,
        left: Math.max(8, Math.min(config.left, window.innerWidth - 208)),
        transformOrigin: config.origin,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Project/Workspace Switcher */}
      {config.type === 'project' &&
        projects.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelectProject(p.id)}
            className={`px-4 py-3 hover:bg-brand-50 dark:hover:bg-slate-700 cursor-pointer flex items-center justify-between text-gray-700 dark:text-slate-200 transition-colors border-b border-gray-50 dark:border-slate-700/50 last:border-0 ${
              currentProjectId === p.id ? 'bg-brand-50/50 dark:bg-slate-700/60' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-md ${p.color} text-white flex items-center justify-center shadow-sm`}>
                <Icon name={p.icon} className="w-4 h-4" />
              </div>
              <span className={`text-sm font-semibold ${currentProjectId === p.id ? 'text-brand-700 dark:text-brand-300' : ''}`}>{p.name}</span>
            </div>
            {currentProjectId === p.id && <Icons.Check className="w-4 h-4 text-brand-600 dark:text-brand-400" />}
          </div>
        ))}

      {/* Task Status Dropdown */}
      {config.type === 'status' &&
        Object.keys(statusConfig).map((key) => (
          <div
            key={key}
            onClick={() => onUpdateAttribute(config.taskId!, 'status', key)}
            className="px-4 py-2.5 hover:bg-brand-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2.5 text-gray-700 dark:text-slate-200 transition-colors border-b border-gray-50 dark:border-slate-700/50 last:border-0"
          >
            <Icon name={statusConfig[key].icon} className={`w-4 h-4 ${statusConfig[key].color.split(' ').find((c: string) => c.startsWith('text-'))}`} />
            <span className="text-sm font-medium">{statusConfig[key].label}</span>
          </div>
        ))}

      {/* Task Priority Dropdown */}
      {config.type === 'priority' &&
        (Object.keys(priorityConfig) as Task['priority'][]).map((key) => (
          <div
            key={key}
            onClick={() => onUpdateAttribute(config.taskId!, 'priority', key)}
            className="px-4 py-2.5 hover:bg-brand-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2.5 text-gray-700 dark:text-slate-200 transition-colors border-b border-gray-50 dark:border-slate-700/50 last:border-0"
          >
            <div className={`w-5 h-5 rounded-full ${priorityConfig[key].bg.split(' ')[0]} flex items-center justify-center`}>
              <Icon name={priorityConfig[key].icon} className={`w-3 h-3 ${priorityConfig[key].color}`} />
            </div>
            <span className="capitalize text-sm font-medium">{key}</span>
          </div>
        ))}

      {/* Requirement Type Dropdown */}
      {config.type === 'reqType' &&
        (Object.keys(typeConfig) as TaskType[]).map((key) => {
          const t = typeConfig[key];
          return (
            <div
              key={key}
              onClick={() => onUpdateAttribute(config.taskId!, 'typeTag', key)}
              className="px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2.5 text-slate-700 dark:text-slate-200 transition-colors border-b border-slate-100 dark:border-slate-700/50 last:border-0"
            >
              <div className={`w-5 h-5 rounded-md ${t.bg} flex items-center justify-center`}>
                <span className={`text-[10px] font-bold ${t.text}`}>{key[0]}</span>
              </div>
              <span className="text-sm font-medium">{t.label}</span>
            </div>
          );
        })}

      {/* Assignee Dropdown */}
      {config.type === 'assignee' &&
        teamMembers.map((name) => (
          <div
            key={name}
            onClick={() => onUpdateAssignee(config.taskId!, name)}
            className="px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2.5 text-slate-700 dark:text-slate-200 transition-colors border-b border-slate-100 dark:border-slate-700/50 last:border-0"
          >
            <div className={`w-6 h-6 rounded-full ${getRandomColor(name)} text-white flex items-center justify-center font-bold text-[10px] shadow-sm`}>
              {getInitials(name)}
            </div>
            <span className="text-sm font-medium">{name}</span>
          </div>
        ))}

      {/* Reporter Dropdown */}
      {config.type === 'reporter' &&
        teamMembers.map((name) => (
          <div
            key={name}
            onClick={() => onUpdateAttribute(config.taskId!, 'reporter', name)}
            className="px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2.5 text-slate-700 dark:text-slate-200 transition-colors border-b border-slate-100 dark:border-slate-700/50 last:border-0"
          >
            <div className={`w-6 h-6 rounded-full ${getRandomColor(name)} text-white flex items-center justify-center font-bold text-[10px] shadow-sm`}>
              {getInitials(name)}
            </div>
            <span className="text-sm font-medium">{name}</span>
          </div>
        ))}

      {/* Date Picker Input */}
      {config.type === 'date' && (
        <div className="p-3 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Due Date</div>
          <input
            type="date"
            onChange={(e) => {
              if (e.target.value) {
                onUpdateAttribute(config.taskId!, 'date', e.target.value);
              }
            }}
            className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </div>
  );
}
