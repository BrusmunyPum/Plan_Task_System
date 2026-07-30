"use client";

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  MessageSquare, 
  CheckSquare,
} from 'lucide-react';
import { Task, initialWaitingList } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface CalendarViewProps {
  tasks: Task[];
  onTaskClick: (taskId: string) => void;
  onNewTaskDate?: (dateStr: string) => void;
}

export default function CalendarView({
  tasks,
  onTaskClick,
  onNewTaskDate
}: CalendarViewProps) {
  const waitingList = initialWaitingList;
  const { query } = useGlobalSearch();
  const [weekStart, setWeekStart] = useState(() => new Date('2026-06-21T00:00:00Z'));

  const days = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(weekStart);
    date.setUTCDate(weekStart.getUTCDate() + index);
    return {
      label: `${date.getUTCDate()} ${date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })}`,
      dateStr: date.toISOString().slice(0, 10),
    };
  });
  const calendarLabel = weekStart.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const moveWeek = (amount: number) => {
    setWeekStart((current) => {
      const next = new Date(current);
      next.setUTCDate(current.getUTCDate() + amount * 7);
      return next;
    });
  };

  const goToCurrentWeek = () => {
    const today = new Date();
    const currentSunday = new Date(Date.UTC(
      today.getUTCFullYear(),
      today.getUTCMonth(),
      today.getUTCDate() - today.getUTCDay(),
    ));
    setWeekStart(currentSunday);
  };

  const filteredWaitingList = waitingList.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex min-w-0 h-full w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#121214] dark:text-zinc-100 transition-colors select-none font-sans">
      {/* Main Calendar Section */}
      <div className="flex-1 min-w-0 flex flex-col h-full border-r border-slate-200 dark:border-zinc-800/80 overflow-x-auto overflow-y-hidden">
        {/* Calendar Header Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-zinc-800/80 bg-white dark:bg-[#16161a] shrink-0 text-xs shadow-xs min-w-[720px]">
          <div className="flex items-center gap-4">
            <span className="font-bold text-sm text-slate-800 dark:text-zinc-200">{calendarLabel}</span>
            <div className="flex items-center gap-1 text-slate-500 dark:text-zinc-400">
              <button
                onClick={() => moveWeek(-1)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
                aria-label="Previous week"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => moveWeek(1)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
                aria-label="Next week"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={goToCurrentWeek}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 font-semibold text-xs transition-colors"
            >
              <span>Today</span>
            </button>
          </div>
        </div>

        {/* Days Header Row */}
        <div className="grid grid-cols-6 border-b border-slate-200 dark:border-zinc-800/80 bg-slate-100/80 dark:bg-[#151518] text-xs font-bold text-slate-600 dark:text-zinc-400 shrink-0 uppercase tracking-wider min-w-[720px]">
          {days.map((day) => (
            <div key={day.dateStr} className="py-2.5 px-3 flex items-center justify-between border-r last:border-r-0 border-slate-200 dark:border-zinc-800/80">
              <span>{day.label}</span>
              <button
                onClick={() => onNewTaskDate && onNewTaskDate(day.dateStr)}
                className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                title={`Create task on ${day.label}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Calendar Day Columns Grid */}
        <div className="grid grid-cols-6 flex-1 overflow-y-auto divide-x divide-slate-200 dark:divide-zinc-800/80 bg-slate-50 dark:bg-[#121214] min-w-[720px]">
          {days.map((day) => {
            const dayTasks = tasks.filter(
              (t) => t.calendarDate === day.dateStr || t.date === day.dateStr
            );

            return (
              <div
                key={day.dateStr}
                className="p-2.5 space-y-3 min-h-[500px] flex flex-col relative transition-colors"
              >
                {/* Day Tasks List */}
                <div className="space-y-3">
                  {dayTasks.map((t) => {
                    let cardBg = 'bg-white dark:bg-zinc-800/90 border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200 shadow-sm';
                    if (t.title.includes('App Force Update')) {
                      cardBg = 'bg-blue-600 border-blue-500 text-white shadow-md';
                    } else if (t.title.includes('Create new Workplace')) {
                      cardBg = 'bg-emerald-600 dark:bg-emerald-700/90 border-emerald-500 text-white shadow-md';
                    } else if (t.title.includes('Testing | Browser')) {
                      cardBg = 'bg-amber-600 dark:bg-amber-800/80 border-amber-500 text-white shadow-md';
                    } else if (t.typeTag === 'Bug') {
                      cardBg = 'bg-purple-600 dark:bg-purple-900/80 border-purple-500 text-white shadow-md';
                    }

                    return (
                      <div
                        key={t.id}
                        onClick={() => onTaskClick(t.id)}
                        className={`p-3 rounded-xl border cursor-pointer hover:scale-[1.01] transition-transform ${cardBg}`}
                      >
                        {/* Header: Assignee Avatar + Full Title */}
                        <div className="flex items-start gap-2 mb-2">
                          {t.initials && (
                            <div className="w-5 h-5 rounded-full bg-black/20 text-[10px] font-bold text-white flex items-center justify-center shrink-0 mt-0.5">
                              {t.initials}
                            </div>
                          )}
                          <span className="font-bold text-xs leading-snug break-words">{t.title}</span>
                        </div>

                        {/* Tags & Counters */}
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20 text-[11px]">
                          {t.tags && t.tags.length > 0 ? (
                            <span className="px-2 py-0.5 rounded bg-black/30 text-white font-semibold">
                              {t.tags[0]}
                            </span>
                          ) : (
                            <span />
                          )}

                          <div className="flex items-center gap-2 font-medium text-white">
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
                </div>

                {/* Empty Place in Column Hover Zone */}
                <div
                  onClick={() => onNewTaskDate && onNewTaskDate(day.dateStr)}
                  className="flex-1 min-h-[120px] rounded-xl border-2 border-dashed border-transparent hover:border-slate-300 dark:hover:border-zinc-700 hover:bg-slate-200/50 dark:hover:bg-zinc-800/30 transition-all flex flex-col items-center justify-center cursor-pointer group/empty text-slate-400 dark:text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400 p-3 mt-2"
                >
                  <div className="opacity-0 group-hover/empty:opacity-100 transition-opacity flex items-center gap-1.5 text-xs font-extrabold">
                    <Plus className="w-4 h-4" />
                    <span>Create new task</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* RIGHT SIDEBAR: Waiting list (12)                                    */}
      {/* -------------------------------------------------------------------- */}
      <div className="w-80 max-xl:hidden flex flex-col h-full bg-slate-100 dark:bg-[#161619] shrink-0 border-l border-slate-200 dark:border-zinc-800">
        {/* Waiting List Header */}
        <div className="p-4 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-[#18181c]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs text-slate-800 dark:text-zinc-200 uppercase tracking-wider">Waiting list</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-zinc-800 text-xs font-bold text-slate-700 dark:text-zinc-300">
              {waitingList.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onNewTaskDate?.(new Date().toISOString().slice(0, 10))}
              className="p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-md text-slate-500 dark:text-zinc-400"
              aria-label="Add task to waiting list"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Backlog List Items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {filteredWaitingList.map((item) => {
            let itemBg = 'bg-white dark:bg-zinc-800/90 border-slate-200 dark:border-zinc-700/80 text-slate-800 dark:text-zinc-100 shadow-xs';
            if (item.title.includes('National')) {
              itemBg = 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-700/80 text-emerald-900 dark:text-emerald-100';
            } else if (item.title.includes('ID Card') || item.title.includes('CV')) {
              itemBg = 'bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-800/80 text-purple-900 dark:text-purple-100';
            } else if (item.title.includes('Testing')) {
              itemBg = 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-100';
            } else if (item.title.includes('Firebase') || item.title.includes('PROD')) {
              itemBg = 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800/80 text-blue-900 dark:text-blue-100';
            }

            return (
              <div
                key={item.id}
                onClick={() => onTaskClick(item.id)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all hover:shadow-md ${itemBg}`}
              >
                <div className="flex items-start gap-2.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-black/20 text-[10px] font-bold text-white flex items-center justify-center shrink-0 mt-0.5">
                    {item.initials}
                  </div>
                  <span className="font-bold leading-snug break-words">{item.title}</span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1.5 border-t border-black/10 dark:border-white/10">
                  {item.tags && item.tags.length > 0 ? (
                    <span className="px-2 py-0.5 rounded bg-black/10 dark:bg-black/40 font-semibold">
                      {item.tags[0]}
                    </span>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2 font-medium">
                    {item.checklistText && (
                      <span className="flex items-center gap-1">
                        <CheckSquare className="w-3.5 h-3.5" />
                        {item.checklistText}
                      </span>
                    )}
                    {item.commentCount !== undefined && item.commentCount > 0 && (
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {item.commentCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
