"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import { 
  HelpCircle, 
  ArrowLeft, 
  ChevronDown, 
  Send, 
  CheckCircle,
  BookOpen,
  LifeBuoy
} from 'lucide-react';
import { useGlobalSearch } from '@/features/search/SearchContext';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function SupportPage() {
  const { query: searchQuery } = useGlobalSearch();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  // Form state
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('General');
  const [message, setMessage] = useState('');

  const faqs: FAQItem[] = [
    {
      question: 'How are developer KPI scores calculated in PlanFlow?',
      answer: 'KPI scores evaluate 5 weighted criteria: Speed & Execution (25%), Work Quality & Clean Code (25%), Requirement Traceability (20%), Timeliness & Deadline Compliance (20%), and Peer Review Collaboration (10%). Scores are updated automatically based on task completions.',
      category: 'KPI & Metrics',
    },
    {
      question: 'How do I group or filter tasks by priority or status?',
      answer: 'Click the SlidersHorizontal icon in the top header bar to reveal the Group & Sort toolbar. You can group tasks by Status Category, Assignee, Priority, or Project ID.',
      category: 'Tasks & Workflow',
    },
    {
      question: 'Can I link system requirements to specific tasks?',
      answer: 'Yes! Navigate to the Requirements tool in the sidebar, select or create a requirement (e.g. REQ-01), and select the target task ID from the dropdown list.',
      category: 'Requirements',
    },
    {
      question: 'How do I toggle between Dark Mode and Light Mode?',
      answer: 'Click your user profile avatar on the top right corner of the header, select Theme, and choose Light, Dark, or Auto system preference.',
      category: 'System & Preferences',
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketSubmitted(true);
    setSubject('');
    setMessage('');
    setTimeout(() => setTicketSubmitted(false), 4000);
  };

  return (
    <AppShell>
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 max-w-5xl mx-auto w-full">
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <div>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </Link>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <HelpCircle className="w-7 h-7 text-emerald-500" />
                <span>Help & Support Center</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400 mt-0.5">
                Browse frequently asked questions or contact support directly. Use the header search to filter help.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-white shadow-lg space-y-2">
            <h2 className="text-lg font-black tracking-tight">How can we help you today?</h2>
            <p className="text-sm font-semibold text-blue-100">Find answers below or send a message to the support team.</p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* FAQs List (2 Cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4.5 h-4.5 text-blue-500" />
                <span>Frequently Asked Questions</span>
              </h2>

              <div className="space-y-3">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full p-4 flex items-center justify-between text-left font-extrabold text-xs text-slate-900 dark:text-white hover:text-blue-500 transition-colors"
                      >
                        <span className="pr-4">{faq.question}</span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-500' : ''}`} />
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 text-xs font-medium text-slate-600 dark:text-zinc-400 border-t border-slate-100 dark:border-zinc-800/80 pt-3 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Support Form (1 Col) */}
            <div className="bg-white dark:bg-[#18181c] border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-xs space-y-4 self-start">
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <LifeBuoy className="w-4.5 h-4.5 text-emerald-500" />
                <span>Contact Technical Support</span>
              </h2>

              {ticketSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span>Support ticket submitted! Our team will respond shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmitTicket} className="space-y-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief description of issue"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="General">General Inquiry</option>
                      <option value="Bug Report">Bug Report</option>
                      <option value="Feature Request">Feature Request</option>
                      <option value="KPI Issue">KPI Calculation Assistance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-zinc-300 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Explain your request or issue..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Ticket</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
    </AppShell>
  );
}
