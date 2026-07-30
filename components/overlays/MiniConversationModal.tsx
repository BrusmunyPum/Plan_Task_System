"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  X,
  ExternalLink,
  Plus,
  Send,
  Smile,
  ChevronDown,
  Check
} from 'lucide-react';
import { NotificationItem } from '@/components/overlays/NotificationPopover';

interface Message {
  id: string;
  sender: string;
  initials: string;
  avatarColor: string;
  text: string;
  images?: string[];
  timestamp: string;
  isSystemLog?: boolean;
  isDivider?: boolean;
  assignedUsers?: string[];
}

const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    sender: 'Choeng Kimlay',
    initials: 'CK',
    avatarColor: 'bg-blue-600',
    text: 'assigned this task to: Sokhchhay Long, Kren Sela',
    timestamp: '3:02 PM',
    assignedUsers: ['Sokhchhay Long', 'Kren Sela']
  },
  {
    id: 'm2',
    sender: 'Choeng Kimlay',
    initials: 'CK',
    avatarColor: 'bg-blue-600',
    text: 'assigned this task to: Sokhchhay Long, Kren Sela',
    timestamp: '3:02 PM',
    assignedUsers: ['Sokhchhay Long', 'Kren Sela']
  },
  {
    id: 'div',
    sender: '',
    initials: '',
    avatarColor: '',
    text: 'July 28, 2026',
    timestamp: '',
    isDivider: true
  },
  {
    id: 'm3',
    sender: 'Kren Sela',
    initials: 'KS',
    avatarColor: 'bg-emerald-600',
    text: 'I have updated the design layout and uploaded the preview screenshots.',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&auto=format&fit=crop&q=60'
    ],
    timestamp: '9:23 PM'
  },
  {
    id: 'm4',
    sender: 'Kren Sela',
    initials: 'KS',
    avatarColor: 'bg-emerald-600',
    text: 'Kren Sela changed status to 🔍 Request Review',
    timestamp: '9:23 PM',
    isSystemLog: true
  }
];

const NOTIFS: NotificationItem[] = [
  { id: 'n1', tag: 'PMS', time: '21:43', title: 'Telegram Notification', message: 'Sokhchhay Long changed status to 🎯 In Progress', isUnread: true },
  { id: 'n2', tag: 'PMS', time: '21:23', title: 'Org Admin | Member | View', message: 'Kren Sela changed status to 🔍 Request Review', isUnread: true },
  { id: 'n3', tag: 'PMS', time: '21:12', title: 'Auth | Profile | Security | Change Password', message: 'Choeng Kimlay changed status to 🔍 Request Review', unreadCount: 2, isUnread: true },
  { id: 'n4', tag: 'PMS', time: '16:19', title: 'Project Detail | Plan | Activities', message: 'Long Chhay changed status to ✔ Completed', unreadCount: 2, isUnread: true },
  { id: 'n5', tag: 'PMS', time: '15:35', title: 'Auth | Profile | Security', message: 'Choeng Kimlay: All these rows should be 56px', isUnread: false },
  { id: 'n6', tag: 'PMS', time: '15:33', title: 'Auth | Profile | Security | Devices', message: 'Sokhchhay Long changed status to 🔄 Re-Open', isUnread: false },
  { id: 'n7', tag: 'PMS', time: '15:05', title: 'User | Project | Statistic', message: 'Choeng Kimlay changed status to 🔄 Re-Open', isUnread: false },
  { id: 'n8', tag: 'PMS', time: '15:18', title: 'Auth | Profile | Security | Login Logs', message: 'Brusmuny Pum changed status to 🎯 In Progress', isUnread: false },
];

export default function MiniConversationModal({
  isOpen,
  onClose,
  selectedNotification,
}: {
  isOpen: boolean;
  onClose: () => void;
  selectedNotification: NotificationItem | null;
}) {
  const [chatInput, setChatInput] = useState('');
  const [locallySelectedNotification, setLocallySelectedNotification] = useState<NotificationItem | null>(null);
  const [notifTab, setNotifTab] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<NotificationItem[]>(NOTIFS);
  const modalRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeNotif = locallySelectedNotification ?? selectedNotification;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        // Prevent immediate close if clicking the notification trigger icon
        const target = e.target as HTMLElement;
        if (target.closest('[title="Notifications"]') || target.closest('[data-dropdown-popover]')) {
          return;
        }
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayTitle = activeNotif?.title || 'Org Admin | Member | View';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setChatInput('');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isUnread: false, unreadCount: undefined })));
  };

  const filteredNotifs = notifications.filter((n) => {
    if (notifTab === 'unread') return n.isUnread;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 pointer-events-none font-sans select-none">
      <div
        ref={modalRef}
        className="absolute top-16 right-6 max-md:inset-x-3 max-md:right-auto pointer-events-auto flex w-[780px] max-lg:w-[calc(100vw-3rem)] max-md:w-auto h-[560px] max-md:h-[calc(100dvh-5rem)] shadow-2xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-[#161a23] text-slate-900 dark:text-slate-100 transition-colors animate-[fadeIn_0.15s_ease-out]"
      >
        {/* ── LEFT PANE: Conversation Thread (440px) ── */}
        <div className="flex flex-col w-[440px] max-lg:w-[58%] max-md:w-full bg-slate-50 dark:bg-[#1c212d] border-r border-slate-200 dark:border-slate-800">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#181c27] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 shadow-xs">
                OA
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{displayTitle}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">PMS-110</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button className="flex max-sm:hidden items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                Request review <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/60 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/60 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {MOCK_MESSAGES.map((m) => {
              if (m.isDivider) {
                return (
                  <div key={m.id} className="flex items-center justify-center my-2">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-[#252b3b] border border-slate-200 dark:border-slate-700/60 px-3 py-1 rounded-full shadow-xs">
                      {m.text}
                    </span>
                  </div>
                );
              }

              if (m.isSystemLog) {
                return (
                  <div key={m.id} className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold py-1 px-2">
                    <span>{m.text}</span>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">{m.timestamp}</span>
                  </div>
                );
              }

              return (
                <div key={m.id} className="space-y-2">
                  {/* Message Bubble Card */}
                  <div className="bg-white dark:bg-[#242a38] border border-slate-200 dark:border-slate-700/60 p-3.5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-6 h-6 rounded-full ${m.avatarColor} text-white font-bold text-[9px] flex items-center justify-center`}>
                          {m.initials}
                        </div>
                        <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">{m.sender}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-400 font-mono">{m.timestamp}</span>
                    </div>

                    <div className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                      {m.text}
                    </div>

                    {/* Image Attachments Grid */}
                    {m.images && (
                      <div className="flex gap-2 pt-1">
                        {m.images.map((img, i) => (
                          <Image
                            key={i}
                            src={img}
                            alt="Conversation attachment preview"
                            width={112}
                            height={80}
                            className="w-28 h-20 object-cover rounded-xl border border-slate-200 dark:border-slate-700 hover:scale-105 transition-transform"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input */}
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181c27] shrink-0">
            <form onSubmit={handleSend} className="flex items-center gap-2 bg-slate-100 dark:bg-[#252b38] border border-slate-200 dark:border-slate-700/70 rounded-xl px-3 py-2">
              <button type="button" className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">
                <Plus className="w-4 h-4" />
              </button>
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 bg-transparent text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none font-medium"
              />
              <button type="button" className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">
                <Smile className="w-4 h-4" />
              </button>
              <button
                type="submit"
                className="w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition-colors shadow-xs shrink-0"
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* ── RIGHT PANE: Notification List (340px) ── */}
        <div className="flex flex-col w-[340px] max-lg:flex-1 max-md:hidden bg-white dark:bg-[#181c26] text-slate-900 dark:text-zinc-100 border-l border-slate-200 dark:border-zinc-800">
          {/* Top Tabs & Action */}
          <div className="p-3.5 border-b border-slate-200 dark:border-zinc-800/80 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-[#141822]">
            <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-zinc-800/90 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setNotifTab('all')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  notifTab === 'all'
                    ? 'bg-white dark:bg-zinc-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setNotifTab('unread')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  notifTab === 'unread'
                    ? 'bg-white dark:bg-zinc-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
                }`}
              >
                Unread
              </button>
            </div>

            <button
              onClick={handleMarkAllRead}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all active:scale-95 shrink-0"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Mark all as read</span>
            </button>
          </div>

          {/* Notification List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-zinc-800/60">
            {filteredNotifs.map((n) => (
              <div
                key={n.id}
                onClick={() => setLocallySelectedNotification(n)}
                className={`h-[56px] px-3.5 py-2 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-[#1f2533] relative flex flex-col justify-center ${
                  activeNotif?.id === n.id
                    ? 'bg-blue-50/70 dark:bg-blue-950/40 border-l-3 border-blue-600 dark:border-blue-500 shadow-xs'
                    : n.isUnread
                    ? 'bg-slate-50/60 dark:bg-[#1a1f2c]'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-0.5">
                  <span className="truncate">{n.tag}</span>
                  <span className="font-mono text-slate-400 dark:text-zinc-400 shrink-0 ml-2">{n.time}</span>
                </div>
                <div className="flex items-center justify-between gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <div className="font-extrabold text-xs text-slate-900 dark:text-zinc-100 truncate">
                      {n.title}
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 truncate">
                      {n.message}
                    </p>
                  </div>
                  {n.unreadCount && n.unreadCount > 0 ? (
                    <span className="w-4.5 h-4.5 rounded-full bg-rose-600 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 shadow-xs">
                      {n.unreadCount}
                    </span>
                  ) : n.isUnread ? (
                    <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
