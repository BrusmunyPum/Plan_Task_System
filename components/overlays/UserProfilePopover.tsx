"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Settings, 
  Moon, 
  Sun, 
  ChevronRight, 
  Box, 
  GitPullRequest, 
  HelpCircle, 
  LogOut,
} from 'lucide-react';
import { useTheme } from '@/features/theme/ThemeContext';
import { useAuth } from '@/features/auth/AuthContext';
import { roleLabels } from '@/features/auth/authorization';

export default function UserProfilePopover({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { currentUser, logout } = useAuth();
  const [isThemeSubmenuOpen, setIsThemeSubmenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  if (!isOpen) return null;

  const handleSelectTheme = (mode: 'light' | 'dark') => {
    setTheme(mode);
    setIsThemeSubmenuOpen(false);
  };

  const navigateTo = (path: string) => {
    onClose();
    router.push(path);
  };

  const handleLogout = () => {
    onClose();
    logout();
  };

  return (
    <div
      ref={popoverRef}
      data-dropdown-popover
      className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-[#1b1f2b] text-slate-900 dark:text-zinc-100 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl z-50 p-2 font-sans select-none animate-[fadeIn_0.15s_ease-out]"
    >
      {/* User Info Header -> Clickable to /user-profile */}
      <div 
        onClick={() => navigateTo('/user-profile')}
        className="flex items-center gap-3 p-3 border-b border-slate-200 dark:border-zinc-800/80 mb-1 hover:bg-slate-100 dark:hover:bg-zinc-800/60 rounded-xl transition-colors cursor-pointer group"
      >
        <div className={`w-9 h-9 rounded-full text-white font-extrabold text-sm flex items-center justify-center shadow-xs ${currentUser?.color ?? 'bg-slate-600'}`}>
          {currentUser?.initials ?? '?'}
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
            {currentUser?.name ?? 'Unknown user'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium truncate">
            {currentUser?.email ?? ''}
          </div>
        </div>
        {currentUser && (
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-black uppercase text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
            {roleLabels[currentUser.accessRole]}
          </span>
        )}
      </div>

      {/* Menu Items */}
      <div className="space-y-0.5 text-xs font-semibold text-slate-700 dark:text-zinc-300">
        {/* Profile Settings -> Navigates to /profile-settings */}
        <button
          onClick={() => navigateTo('/profile-settings')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <Settings className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
          <span>Profile settings</span>
        </button>

        {/* Theme Item with CLICK Flyout Submenu */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsThemeSubmenuOpen((prev) => !prev);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
              isThemeSubmenuOpen
                ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-500/30'
                : 'hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
              <span>Theme</span>
            </div>
            <ChevronRight className={`w-4 h-4 text-slate-400 dark:text-zinc-400 transition-transform ${isThemeSubmenuOpen ? 'rotate-90' : ''}`} />
          </button>

          {/* Theme Submenu Flyout on Left Side on CLICK */}
          {isThemeSubmenuOpen && (
            <div
              className="absolute right-full top-0 mr-2 w-44 bg-white dark:bg-[#141822] border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl p-1.5 z-50 space-y-0.5 animate-[fadeIn_0.15s_ease-out]"
            >
              <button
                onClick={() => handleSelectTheme('light')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors ${
                  theme === 'light'
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Light</span>
              </button>
              <button
                onClick={() => handleSelectTheme('dark')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-colors ${
                  theme === 'dark'
                    ? 'bg-blue-600 text-white font-bold shadow-xs'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>Dark</span>
              </button>
            </div>
          )}
        </div>

        {/* Latest Platform Updates -> Navigates to /updates */}
        <button
          onClick={() => navigateTo('/updates')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <Box className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
          <span>Latest platform updates</span>
        </button>

        {/* Product Roadmap -> Navigates to /roadmap */}
        <button
          onClick={() => navigateTo('/roadmap')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <GitPullRequest className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
          <span>Product roadmap</span>
        </button>

        {/* Support -> Navigates to /support */}
        <button
          onClick={() => navigateTo('/support')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <HelpCircle className="w-4 h-4 text-slate-400 dark:text-zinc-400" />
          <span>Support</span>
        </button>

        <div className="h-px bg-slate-200 dark:bg-zinc-800/80 my-1" />

        {/* Log Out */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors font-bold"
        >
          <LogOut className="w-4 h-4" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
}
