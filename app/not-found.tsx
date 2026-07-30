import Link from 'next/link';
import { ArrowLeft, SearchX } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen w-full bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-zinc-100 flex items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#18181c] p-8 text-center shadow-xl">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
          <SearchX className="w-6 h-6" />
        </div>
        <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">404</p>
        <h1 className="mt-2 text-xl font-black">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
          This page may have moved or the address may be incorrect.
        </p>
        <Link
          href="/tasks"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs font-bold text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to workspace
        </Link>
      </section>
    </main>
  );
}
