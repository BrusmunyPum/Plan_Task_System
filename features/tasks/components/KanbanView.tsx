"use client";

import React from 'react';
import { 
  CheckSquare, 
  MessageSquare, 
  Plus 
} from 'lucide-react';
import { 
  statusConfig, 
  Task 
} from '@/data/workspace';

interface KanbanViewProps {
  tasks: Task[];
  onTaskClick: (id: string) => void;
  onDropdownOpen?: (e: React.MouseEvent, type: string, id: string) => void;
  onTaskMove: (id: string, status: string) => void;
  onNewTaskClick?: () => void;
}

export default function KanbanView({
  tasks,
  onTaskClick,
  onTaskMove,
  onNewTaskClick,
}: KanbanViewProps) {
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    setTimeout(() => {
      (e.target as HTMLElement).classList.add('opacity-40');
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.remove('opacity-40');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onTaskMove(taskId, status);
    }
  };

  return (
    <div className="h-full flex gap-4 overflow-x-auto p-6 items-start select-none font-sans text-xs bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 transition-colors">
      {Object.keys(statusConfig).map((statusKey) => {
        const columnTasks = tasks.filter((t) => t.status === statusKey);
        const config = statusConfig[statusKey] || { label: statusKey, icon: 'Square', color: 'bg-slate-100 text-slate-800' };

        return (
          <div
            key={statusKey}
            className="flex-shrink-0 w-80 flex flex-col rounded-2xl border border-slate-200 bg-slate-100/70 dark:border-zinc-800/80 dark:bg-[#151518] max-h-full overflow-hidden transition-colors shadow-xs"
            onDrop={(e) => handleDrop(e, statusKey)}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
          >
            {/* Column Header */}
            <div className="px-4 py-3.5 flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-[#18181c] rounded-t-2xl">
              <h3 className="font-extrabold text-slate-800 dark:text-zinc-200 text-xs uppercase tracking-wider flex items-center gap-2">
                <span>{config.label}</span>
                <span className="bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 text-[11px] py-0.5 px-2 rounded-full font-bold">
                  {columnTasks.length}
                </span>
              </h3>

              <button
                onClick={onNewTaskClick}
                className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded text-slate-400 dark:text-zinc-400"
                aria-label={`Add task to ${config.label}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Column Cards Container */}
            <div className="p-3 flex-1 overflow-y-auto space-y-3 flex flex-col min-h-[450px]">
              {columnTasks.map((t) => {
                let cardBg = 'bg-white border-slate-200 text-slate-800 dark:bg-zinc-800/90 dark:border-zinc-700 dark:text-zinc-200 shadow-sm';
                // Map task type to accent colors
                const typeColorMap: Record<string, string> = {
                  Feature: 'bg-blue-100 border-blue-200 text-blue-950 dark:bg-blue-900/70 dark:border-blue-700 dark:text-blue-100 shadow-sm',
                  Testing: 'bg-amber-100 border-amber-200 text-amber-950 dark:bg-amber-900/70 dark:border-amber-700 dark:text-amber-100 shadow-sm',
                  Bug: 'bg-purple-100 border-purple-200 text-purple-950 dark:bg-purple-900/70 dark:border-purple-700 dark:text-purple-100 shadow-sm',
                  Improvement: 'bg-emerald-100 border-emerald-200 text-emerald-950 dark:bg-emerald-900/70 dark:border-emerald-700 dark:text-emerald-100 shadow-sm',
                };
                if (t.typeTag && typeColorMap[t.typeTag]) {
                  cardBg = typeColorMap[t.typeTag];
                } else if (t.title.includes('App Force Update')) {
                  cardBg = typeColorMap.Feature;
                } else if (t.title.includes('Create new Workplace')) {
                  cardBg = typeColorMap.Improvement;
                } else if (t.title.includes('Testing | Browser')) {
                  cardBg = typeColorMap.Testing;
                } else if (t.title.includes('Branch')) {
                  cardBg = typeColorMap.Bug;
                }

                return (
                  <div
                    key={t.id}
                    className={`p-3.5 rounded-xl border cursor-pointer hover:scale-[1.01] transition-transform ${cardBg}`}
                    draggable
                    onClick={() => onTaskClick(t.id)}
                    onDragStart={(e) => handleDragStart(e, t.id)}
                    onDragEnd={handleDragEnd}
                  >
                    {/* Header: Assignee Avatar + Full Title */}
                    <div className="flex items-start gap-2.5 mb-2">
                      {t.initials && (
                        <div className="w-6 h-6 rounded-full bg-black/10 text-current dark:bg-black/25 dark:text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          {t.initials}
                        </div>
                      )}
                      <span className="font-bold text-xs leading-snug break-words">{t.title}</span>
                    </div>

                    {/* Footer: Tags & Metrics */}
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-black/10 dark:border-white/20 text-xs font-semibold">
                      {t.tags && t.tags.length > 0 ? (
                        <span className="px-2 py-0.5 rounded bg-black/10 text-current dark:bg-black/25 dark:text-white font-bold text-[11px]">
                          {t.tags[0]}
                        </span>
                      ) : (
                        <span />
                      )}

                      <div className="flex items-center gap-2.5">
                        {t.checklistText && (
                          <span className="flex items-center gap-1">
                            <CheckSquare className="w-3.5 h-3.5" />
                            {t.checklistText}
                          </span>
                        )}
                        {t.commentCount !== undefined && t.commentCount > 0 && (
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5" />
                            {t.commentCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {columnTasks.length === 0 && (
                <div className="text-center p-6 border-2 border-dashed border-slate-300 dark:border-zinc-800 rounded-xl text-slate-400 dark:text-zinc-500 text-xs font-bold my-auto">
                  No tasks · Drag items here
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
