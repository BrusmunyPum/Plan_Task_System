"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  LayoutGrid, 
  ArrowUpDown, 
  Flag, 
  User, 
  Tag, 
  AlertCircle, 
  Calendar, 
  ChevronRight,
  Check,
  Clock
} from 'lucide-react';

interface FilterToolbarProps {
  groupBy: string;
  onGroupByChange: (group: string) => void;
  sortBy: string;
  onSortByChange: (sort: string) => void;
}

export default function FilterToolbar({
  groupBy,
  onGroupByChange,
  sortBy,
  onSortByChange
}: FilterToolbarProps) {
  const [isGroupOpen, setIsGroupOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const groupRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (groupRef.current && !groupRef.current.contains(e.target as Node)) {
        setIsGroupOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const groupOptions = [
    { label: 'Status category', icon: Flag },
    { label: 'Status', icon: Flag },
    { label: 'Assignee', icon: User },
    { label: 'Reporter', icon: User },
    { label: 'Type', icon: Tag },
    { label: 'Priority', icon: AlertCircle },
    { label: 'Overdue', icon: AlertCircle },
    { label: 'Overspent', icon: AlertCircle },
  ];

  const sortOptions = [
    { label: 'Manual sorting', icon: ArrowUpDown },
    { label: 'Name', icon: ArrowUpDown },
    { label: 'Status', icon: Flag },
    { label: 'Type', icon: Tag },
    { label: 'Due date', icon: Calendar },
    { label: 'Priority', icon: AlertCircle },
    { label: 'Assignee', icon: User },
    { label: 'Estimated time', icon: Clock },
  ];

  return (
    <div className="px-6 max-md:px-3 py-2 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-[#151518] flex items-center gap-3 shrink-0 text-xs font-semibold select-none shadow-xs overflow-x-auto">
      {/* -------------------------------------------------------------------- */}
      {/* GROUP BY DROPDOWN BUTTON                                            */}
      {/* -------------------------------------------------------------------- */}
      <div className="relative shrink-0" ref={groupRef}>
        <button
          onClick={() => {
            setIsGroupOpen(!isGroupOpen);
            setIsSortOpen(false);
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all font-bold ${
            groupBy !== 'Status category'
              ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
              : 'bg-blue-100/80 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/80 hover:bg-blue-200/80 dark:hover:bg-blue-900/60'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Group: {groupBy}</span>
        </button>

        {isGroupOpen && (
          <div className="absolute top-full left-0 mt-1.5 w-60 bg-white dark:bg-[#232730] border border-slate-200 dark:border-zinc-700 rounded-xl shadow-2xl py-1.5 z-50 text-slate-800 dark:text-zinc-200">
            {groupOptions.map((opt) => {
              const IconComp = opt.icon;
              const isSelected = groupBy === opt.label;
              return (
                <button
                  key={opt.label}
                  onClick={() => {
                    onGroupByChange(opt.label);
                    setIsGroupOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-[#2d3342] text-blue-700 dark:text-white font-bold'
                      : 'hover:bg-slate-100 dark:hover:bg-zinc-800/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
                    <span>{opt.label}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* SORT BY DROPDOWN BUTTON                                             */}
      {/* -------------------------------------------------------------------- */}
      <div className="relative shrink-0" ref={sortRef}>
        <button
          onClick={() => {
            setIsSortOpen(!isSortOpen);
            setIsGroupOpen(false);
          }}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all font-bold ${
            sortBy !== 'Manual sorting'
              ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
              : 'bg-slate-200/70 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-slate-300 dark:border-zinc-700 hover:bg-slate-300/70 dark:hover:bg-zinc-700'
          }`}
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          <span>{sortBy === 'Manual sorting' ? '⇅ Sort' : `Sort: ${sortBy}`}</span>
        </button>

        {isSortOpen && (
          <div className="absolute top-full left-0 mt-1.5 w-64 bg-white dark:bg-[#232730] border border-slate-200 dark:border-zinc-700 rounded-xl shadow-2xl py-1.5 z-50 text-slate-800 dark:text-zinc-200">
            {sortOptions.map((opt) => {
              const IconComp = opt.icon;
              const isSelected = sortBy === opt.label;
              return (
                <button
                  key={opt.label}
                  onClick={() => {
                    onSortByChange(opt.label);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 flex items-center justify-between transition-colors ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-[#2d3342] text-blue-700 dark:text-white font-bold'
                      : 'hover:bg-slate-100 dark:hover:bg-zinc-800/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
                    <span>{opt.label}</span>
                  </div>
                  {isSelected ? (
                    <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-500" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
