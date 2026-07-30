"use client";

import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen w-full bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#18181c] p-8 text-center shadow-xl">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="mt-5 text-xl font-black">Something went wrong</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
          The page could not finish loading. Try again without losing your place.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs font-bold text-white"
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </button>
      </section>
    </main>
  );
}
