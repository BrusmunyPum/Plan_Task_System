"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import { useTheme } from '@/features/theme/ThemeContext';
import { 
  User, 
  Moon, 
  Sun, 
  Bell, 
  ShieldCheck, 
  ArrowLeft, 
  Save, 
  Check,
  Lock,
} from 'lucide-react';

export default function ProfileSettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'profile' | 'theme' | 'notifications' | 'security'>('profile');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [name, setName] = useState('Brusmuny Pum');
  const [email, setEmail] = useState('brusmuny@digitalteam.com');
  const [title, setTitle] = useState('Lead Frontend & Product Engineer');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [bio, setBio] = useState('Passionate software engineer focused on building enterprise task & workflow management systems with React and Next.js.');

  // Notification states
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [taskMentions, setTaskMentions] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 max-w-5xl mx-auto w-full">
          {/* Header & Back Button */}
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/user-profile"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Profile</span>
              </Link>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Profile & Account Settings
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                Manage your personal information, system preferences, theme, and security.
              </p>
            </div>

            {savedSuccess && (
              <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
                <Check className="w-4 h-4" />
                <span>Settings saved successfully!</span>
              </div>
            )}
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar Navigation Tabs */}
            <div className="md:col-span-1 space-y-1.5">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all text-left ${
                  activeTab === 'profile'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#18181c] text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Personal Info</span>
              </button>

              <button
                onClick={() => setActiveTab('theme')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all text-left ${
                  activeTab === 'theme'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#18181c] text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Theme & Appearance</span>
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all text-left ${
                  activeTab === 'notifications'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#18181c] text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </button>

              <button
                onClick={() => setActiveTab('security')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs transition-all text-left ${
                  activeTab === 'security'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-[#18181c] text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Security & Password</span>
              </button>
            </div>

            {/* Content Tab Panel */}
            <div className="md:col-span-3 bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs">
              {/* TAB 1: PERSONAL INFO */}
              {activeTab === 'profile' && (
                <form onSubmit={handleSave} className="space-y-5">
                  <h2 className="text-base font-black text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-3">
                    Personal Information
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Job Title</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Phone Number</label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Biography & Summary</label>
                    <textarea
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-sm transition-all active:scale-95 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Personal Info</span>
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 2: THEME & APPEARANCE */}
              {activeTab === 'theme' && (
                <div className="space-y-6">
                  <h2 className="text-base font-black text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-3">
                    Theme & System Appearance
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Dark Theme */}
                    <div
                      onClick={() => setTheme('dark')}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        theme === 'dark'
                          ? 'border-blue-600 bg-blue-600/10 ring-2 ring-blue-500'
                          : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 hover:border-slate-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-3">
                        <Moon className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-xs text-slate-900 dark:text-white">Dark Mode</div>
                      <div className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 mt-1">Sleek dark theme optimized for low light.</div>
                    </div>

                    {/* Light Theme */}
                    <div
                      onClick={() => setTheme('light')}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        theme === 'light'
                          ? 'border-blue-600 bg-blue-600/10 ring-2 ring-blue-500'
                          : 'border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 hover:border-slate-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center mb-3">
                        <Sun className="w-5 h-5" />
                      </div>
                      <div className="font-extrabold text-xs text-slate-900 dark:text-white">Light Mode</div>
                      <div className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 mt-1">Clean, bright interface for daylight environments.</div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-base font-black text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-3">
                    Notification Settings
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40">
                      <div>
                        <div className="font-extrabold text-xs text-slate-900 dark:text-white">Email Notifications</div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Receive email updates for task assignments & comments.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={emailNotifs}
                        onChange={(e) => setEmailNotifs(e.target.checked)}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40">
                      <div>
                        <div className="font-extrabold text-xs text-slate-900 dark:text-white">Direct Mentions</div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Get notified whenever someone @mentions you in comments.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={taskMentions}
                        onChange={(e) => setTaskMentions(e.target.checked)}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-zinc-800 bg-slate-50/50 dark:bg-zinc-900/40">
                      <div>
                        <div className="font-extrabold text-xs text-slate-900 dark:text-white">Daily KPI Digest</div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">Receive a daily morning summary of your team&apos;s KPI velocity.</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={dailyDigest}
                        onChange={(e) => setDailyDigest(e.target.checked)}
                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: SECURITY */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h2 className="text-base font-black text-slate-900 dark:text-white border-b border-slate-100 dark:border-zinc-800 pb-3">
                    Account Security & Authentication
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">Current Password</label>
                      <input
                        type="password"
                        placeholder="••••••••••••"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1.5">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••••••"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <button
                      onClick={() => {
                        setSavedSuccess(true);
                        setTimeout(() => setSavedSuccess(false), 3000);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-sm transition-all active:scale-95 flex items-center gap-2"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Update Password</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
    </AppShell>
  );
}
