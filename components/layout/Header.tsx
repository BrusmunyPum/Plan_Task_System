"use client";

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { 
  Plus, 
  Table as TableIcon, 
  Kanban as KanbanIcon, 
  SlidersHorizontal, 
  Search, 
  Bell,
  X,
} from 'lucide-react';
import { initialMembers } from '@/data/workspace';
import NotificationPopover, { NotificationItem } from '@/components/overlays/NotificationPopover';
import UserProfilePopover from '@/components/overlays/UserProfilePopover';
import { useGlobalSearch } from '@/features/search/SearchContext';
import { routeSearchPlaceholders } from '@/config/routes';
import { useAuth } from '@/features/auth/AuthContext';
import { PermissionGate } from '@/features/auth/components/PermissionGate';

interface HeaderProps {
  activeTool?: 'tasks' | 'calendar' | 'notes' | 'members' | 'kpi' | 'requirements' | 'capacity';
  currentTab?: string;
  onTabChange?: (tab: string) => void;
  onNewTaskClick?: () => void;
  onNewPlanClick?: () => void;
  isFilterBarOpen?: boolean;
  onToggleFilterBar?: () => void;
  onNotificationClick?: (item: NotificationItem) => void;
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
  onExportClick?: () => void;
}

export default function Header({
  activeTool = 'tasks',
  currentTab = 'table',
  onTabChange,
  onNewTaskClick,
  onNewPlanClick,
  isFilterBarOpen = false,
  onToggleFilterBar,
  onNotificationClick,
}: HeaderProps) {
  const pathname = usePathname();
  const { currentUser } = useAuth();
  const { query, setQuery, clearQuery } = useGlobalSearch();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        setIsNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsUserProfileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsNotificationOpen(false);
        setIsUserProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCreate = () => {
    if (onNewTaskClick) onNewTaskClick();
    else if (onNewPlanClick) onNewPlanClick();
  };

  return (
    <header className="h-16 w-full min-w-0 self-stretch flex items-center justify-between px-6 max-lg:pl-16 max-lg:pr-3 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#18181c] text-slate-900 dark:text-zinc-100 transition-colors shrink-0 select-none shadow-xs">
      {/* Left side actions */}
      <div className="flex items-center gap-2 md:gap-3 min-w-0">
        {pathname === '/tasks' && activeTool === 'tasks' ? (
          <>
            <PermissionGate permission="task:create">
              <button
                onClick={handleCreate}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all active:scale-[0.98]"
              >
                <Plus className="w-4 h-4" />
                <span className="max-sm:hidden">Add new</span>
              </button>
            </PermissionGate>

            {/* View Switchers */}
            {onTabChange && (
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-zinc-800/80 p-1 rounded-xl border border-slate-200 dark:border-zinc-700/60 text-xs">
                <button
                  onClick={() => onTabChange('table')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all font-bold ${
                    currentTab === 'table'
                      ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <TableIcon className="w-4 h-4" />
                  <span className="max-lg:hidden">Table view</span>
                </button>
                <button
                  onClick={() => onTabChange('kanban')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all font-bold ${
                    currentTab === 'kanban'
                      ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                  }`}
                >
                  <KanbanIcon className="w-4 h-4" />
                  <span className="max-lg:hidden">Kanban board</span>
                </button>
              </div>
            )}

            {/* Filter toggle button */}
            <button
              onClick={onToggleFilterBar}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isFilterBarOpen
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 border-slate-200 dark:border-zinc-800'
              }`}
              title="Toggle Group & Sort Controls"
              aria-label="Toggle group and sort controls"
              aria-pressed={isFilterBarOpen}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </>
        ) : null}
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
        {/* Team Member Avatars Stack with Tooltips */}
        <div className="hidden xl:flex items-center -space-x-2 mr-1">
          {initialMembers.slice(0, 4).map((m) => (
            <div key={m.id} className="relative group">
              <div
                className={`w-8 h-8 rounded-full ${m.color} text-white font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#18181c] shadow-xs cursor-pointer`}
              >
                {m.initials}
              </div>

              {/* Tooltip Pill */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block bg-slate-900 dark:bg-zinc-800 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none">
                {m.name}
              </div>
            </div>
          ))}
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-zinc-700 text-slate-700 dark:text-zinc-300 font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#18181c]">
            +7
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-56 max-sm:w-36">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={routeSearchPlaceholders[pathname] ?? 'Search this page'}
            aria-label={routeSearchPlaceholders[pathname] ?? 'Search this page'}
            className="w-full pl-9 pr-9 py-2 text-xs rounded-xl bg-slate-100 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/60 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={clearQuery}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Notification Bell Icon Container */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setIsNotificationOpen((prev) => !prev)}
            className={`p-2 rounded-xl transition-all relative cursor-pointer ${
              isNotificationOpen
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
            title="Notifications"
            aria-label="Open notifications"
            aria-expanded={isNotificationOpen}
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="w-4 h-4 rounded-full bg-rose-600 text-white font-extrabold text-[10px] flex items-center justify-center absolute -top-1 -right-1 shadow-xs border-2 border-white dark:border-[#18181c]">
              4
            </span>
          </button>

          {/* Notifications Drawer Popover */}
          <NotificationPopover
            isOpen={isNotificationOpen}
            onClose={() => setIsNotificationOpen(false)}
            onNotificationItemSelect={(item) => {
              setIsNotificationOpen(false);
              if (onNotificationClick) onNotificationClick(item);
            }}
          />
        </div>

        {/* User Profile Avatar Badge & Dropdown Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsUserProfileOpen((prev) => !prev)}
            className={`w-8 h-8 rounded-full text-white font-bold text-xs flex items-center justify-center border-2 border-white/40 shadow-xs cursor-pointer active:scale-95 transition-transform ${currentUser?.color ?? 'bg-slate-600'}`}
            title="User Profile & Settings"
            aria-label="Open user profile and settings"
            aria-expanded={isUserProfileOpen}
          >
            {currentUser?.initials ?? '?'}
          </button>

          {/* User Profile Dropdown Popover */}
          <UserProfilePopover
            isOpen={isUserProfileOpen}
            onClose={() => setIsUserProfileOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
