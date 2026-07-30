"use client";

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

export interface NotificationItem {
  id: string;
  taskId?: string;
  tag: string;
  time: string;
  title: string;
  message: string;
  unreadCount?: number;
  isUnread: boolean;
}

export default function NotificationPopover({
  isOpen,
  onClose,
  onNotificationItemSelect
}: {
  isOpen: boolean;
  onClose: () => void;
  onNotificationItemSelect?: (item: NotificationItem) => void;
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      taskId: 'PLN-101',
      tag: 'PMS',
      time: '21:43',
      title: 'Telegram Notification',
      message: 'Sokhchhay Long changed status to 🎯 In Progress',
      isUnread: true
    },
    {
      id: 'notif-2',
      taskId: 'PLN-102',
      tag: 'PMS',
      time: '21:23',
      title: 'Org Admin | Member | View',
      message: 'Kren Sela changed status to 🔍 Request Review',
      isUnread: true
    },
    {
      id: 'notif-3',
      taskId: 'PLN-103',
      tag: 'PMS',
      time: '21:12',
      title: 'Auth | Profile | Security | Change Password',
      message: 'Choeng Kimlay changed status to 🔍 Request Review',
      unreadCount: 2,
      isUnread: true
    },
    {
      id: 'notif-4',
      taskId: 'PLN-104',
      tag: 'PMS',
      time: '16:19',
      title: 'Project Detail | Plan | Activities',
      message: 'Long Chhay changed status to ✔ Completed',
      unreadCount: 2,
      isUnread: true
    },
    {
      id: 'notif-5',
      taskId: 'PLN-105',
      tag: 'PMS',
      time: '15:35',
      title: 'Auth | Profile | Security',
      message: 'Choeng Kimlay: All these rows should be 56px',
      isUnread: false
    },
    {
      id: 'notif-6',
      taskId: 'PLN-106',
      tag: 'PMS',
      time: '15:33',
      title: 'Auth | Profile | Security | Devices',
      message: 'Sokhchhay Long changed status to 🔄 Re-Open',
      isUnread: false
    },
    {
      id: 'notif-7',
      taskId: 'PLN-107',
      tag: 'PMS',
      time: '15:05',
      title: 'User | Project | Statistic',
      message: 'Choeng Kimlay changed status to 🔄 Re-Open',
      isUnread: false
    },
    {
      id: 'notif-8',
      taskId: 'PLN-108',
      tag: 'PMS',
      time: '15:18',
      title: 'Auth | Profile | Security | Login Logs',
      message: 'Brusmuny Pum changed status to 🎯 In Progress',
      isUnread: false
    }
  ]);

  if (!isOpen) return null;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'unread') return n.isUnread;
    return true;
  });

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false, unreadCount: undefined })));
  };

  const handleItemClick = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isUnread: false, unreadCount: undefined } : n))
    );
    if (onNotificationItemSelect) {
      onNotificationItemSelect(item);
    }
  };

  return (
    <div
      data-dropdown-popover
      className="absolute top-full right-0 mt-2 w-[min(24rem,calc(100vw-1.5rem))] max-sm:fixed max-sm:inset-x-3 max-sm:top-16 max-sm:w-auto max-h-[80vh] bg-white dark:bg-[#181c26] text-slate-900 dark:text-zinc-100 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden font-sans select-none animate-[fadeIn_0.2s_ease-out]"
    >
      {/* Top Header & Tab Switcher Bar */}
      <div className="p-3.5 border-b border-slate-200 dark:border-zinc-800/80 flex items-center justify-between bg-slate-50 dark:bg-[#141822] shrink-0">
        <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-zinc-800/90 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1 rounded-lg transition-all ${
              activeTab === 'all'
                ? 'bg-white dark:bg-zinc-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`px-3 py-1 rounded-lg transition-all ${
              activeTab === 'unread'
                ? 'bg-white dark:bg-zinc-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            Unread
          </button>
        </div>

        {/* Mark All As Read Primary Button */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all active:scale-95"
          >
            <Check className="w-3.5 h-3.5" />
            <span className="max-sm:hidden">Mark all as read</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-800"
            aria-label="Close notifications"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-zinc-800/60">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400 dark:text-zinc-500 text-xs font-medium">
            No unread notifications
          </div>
        ) : (
          filteredNotifications.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`h-[56px] px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#1f2533] transition-colors cursor-pointer relative group flex flex-col justify-center ${
                item.isUnread ? 'bg-slate-50/60 dark:bg-[#1a1f2c]' : ''
              }`}
            >
              {/* Header row: Tag and Time */}
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-0.5">
                <span className="truncate">{item.tag}</span>
                <span className="font-mono text-slate-400 dark:text-zinc-400 shrink-0 ml-2">{item.time}</span>
              </div>

              {/* Title & Message row */}
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="min-w-0 flex-1">
                  <div className="font-extrabold text-xs text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                    {item.title}
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 truncate">
                    {item.message}
                  </p>
                </div>

                {item.unreadCount && item.unreadCount > 0 ? (
                  <span className="w-4.5 h-4.5 rounded-full bg-rose-600 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 shadow-xs">
                    {item.unreadCount}
                  </span>
                ) : item.isUnread ? (
                  <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
