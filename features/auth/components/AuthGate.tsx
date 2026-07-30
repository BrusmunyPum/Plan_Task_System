"use client";

import { LockKeyhole } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { roleLabels } from '@/features/auth/authorization';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { allProfiles, isLoggedIn, login } = useAuth();

  if (isLoggedIn) return children;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-slate-100 p-6 text-slate-900 dark:bg-[#121214] dark:text-zinc-100">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-[#18181c]">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <LockKeyhole className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-black">Sign in to PlanFlow</h1>
            <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
              Choose a demo account to test its role and permissions.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {allProfiles.map((profile) => (
            <button
              key={profile.name}
              type="button"
              onClick={() => login(profile.name)}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-3 text-left transition-colors hover:border-blue-400 hover:bg-blue-50 dark:border-zinc-800 dark:hover:border-blue-500 dark:hover:bg-blue-950/20"
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black text-white ${profile.color}`}>
                {profile.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold">{profile.name}</span>
                <span className="block truncate text-xs text-slate-500 dark:text-zinc-400">
                  {profile.jobTitle}
                </span>
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                {roleLabels[profile.accessRole]}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-slate-500 dark:text-zinc-500">
          Demo only: production authentication must validate a server-side session through an
          authentication provider.
        </p>
      </section>
    </main>
  );
}
