"use client";

import React, { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  Bold,
  Check,
  CheckSquare,
  ChevronDown,
  Clock3,
  FileText,
  Italic,
  Link as LinkIcon,
  List,
  Pin,
  Plus,
  Trash2,
  Underline,
} from 'lucide-react';
import { initialNotes, Note, projects } from '@/data/workspace';
import { useGlobalSearch } from '@/features/search/SearchContext';
import { useAuth } from '@/features/auth/AuthContext';

type StoredNote = Note & {
  createdAt?: string;
  updatedAt?: string;
  pinned?: boolean;
};

const NOTES_STORAGE_KEY = 'planflow.notes.v1';
const noteListeners = new Set<() => void>();
let noteSnapshot: StoredNote[] = initialNotes;
let serializedSnapshot: string | null = null;

function isStoredNote(value: unknown): value is StoredNote {
  if (!value || typeof value !== 'object') return false;
  const note = value as Partial<StoredNote>;
  return (
    typeof note.id === 'string' &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    typeof note.lastEdited === 'string'
  );
}

function getNotesSnapshot(): StoredNote[] {
  try {
    const stored = localStorage.getItem(NOTES_STORAGE_KEY);
    if (stored === serializedSnapshot) return noteSnapshot;

    serializedSnapshot = stored;
    if (!stored) {
      noteSnapshot = initialNotes;
      return noteSnapshot;
    }

    const parsed: unknown = JSON.parse(stored);
    noteSnapshot = Array.isArray(parsed) && parsed.every(isStoredNote) ? parsed : initialNotes;
  } catch {
    // Keep the last valid snapshot if browser storage is unavailable or corrupt.
  }
  return noteSnapshot;
}

function getServerNotesSnapshot(): StoredNote[] {
  return initialNotes;
}

function subscribeToNotes(listener: () => void) {
  noteListeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === NOTES_STORAGE_KEY) {
      serializedSnapshot = null;
      listener();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    noteListeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function saveNotes(notes: StoredNote[]) {
  noteSnapshot = notes;
  serializedSnapshot = JSON.stringify(notes);
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, serializedSnapshot);
  } catch {
    // Notes remain usable for this session even if persistence is unavailable.
  }
  noteListeners.forEach((listener) => listener());
}

function formatEditedTime(note: StoredNote) {
  if (!note.updatedAt) return note.lastEdited;
  const editedAt = new Date(note.updatedAt);
  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - editedAt.getTime()) / 60_000));

  if (elapsedMinutes < 1) return 'Just now';
  if (elapsedMinutes < 60) return `${elapsedMinutes}m ago`;
  if (elapsedMinutes < 1_440) return `${Math.floor(elapsedMinutes / 60)}h ago`;
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' }).format(editedAt);
}

function getPreview(content: string) {
  return content
    .split('\n')
    .map((line) => line.replace(/^[-#>*\s]+/, '').trim())
    .find(Boolean) || 'Empty note';
}

export default function NotesView() {
  const notes = useSyncExternalStore(
    subscribeToNotes,
    getNotesSnapshot,
    getServerNotesSnapshot,
  );
  const [selectedNoteId, setSelectedNoteId] = useState(initialNotes[0]?.id ?? '');
  const { query: searchQuery, clearQuery } = useGlobalSearch();
  const { can } = useAuth();
  const canEditNotes = can('note:update');
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const activeNote = notes.find((note) => note.id === selectedNoteId) ?? notes[0] ?? null;

  const visibleNotes = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return [...notes]
      .filter((note) => {
        if (!normalizedQuery) return true;
        return (
          note.title.toLowerCase().includes(normalizedQuery) ||
          note.content.toLowerCase().includes(normalizedQuery)
        );
      })
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        if (a.updatedAt && b.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
        if (a.updatedAt) return -1;
        if (b.updatedAt) return 1;
        return 0;
      });
  }, [notes, searchQuery]);

  const wordCount = useMemo(() => {
    if (!activeNote) return 0;
    const words = activeNote.content.trim().match(/\S+/g);
    return words?.length ?? 0;
  }, [activeNote]);

  const updateActiveNote = (patch: Partial<StoredNote>) => {
    if (!activeNote || !canEditNotes) return;
    const now = new Date().toISOString();
    saveNotes(
      notes.map((note) =>
        note.id === activeNote.id
          ? { ...note, ...patch, updatedAt: now, lastEdited: 'Just now' }
          : note
      )
    );
  };

  const handleCreateNote = () => {
    if (!canEditNotes) return;
    const now = new Date().toISOString();
    const newNote: StoredNote = {
      id: `note-${Date.now()}`,
      title: 'Untitled note',
      lastEdited: 'Just now',
      content: '',
      createdAt: now,
      updatedAt: now,
    };
    saveNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
    clearQuery();
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const handleDeleteNote = () => {
    if (!activeNote || !canEditNotes) return;
    const confirmed = window.confirm(`Delete “${activeNote.title || 'Untitled note'}”?`);
    if (!confirmed) return;

    const activeIndex = notes.findIndex((note) => note.id === activeNote.id);
    const nextNotes = notes.filter((note) => note.id !== activeNote.id);
    saveNotes(nextNotes);
    setSelectedNoteId(nextNotes[Math.min(activeIndex, nextNotes.length - 1)]?.id ?? '');
  };

  const handleTogglePinned = () => {
    if (!activeNote) return;
    updateActiveNote({ pinned: !activeNote.pinned });
  };

  const applyTextFormat = (prefix: string, suffix = prefix, placeholder = 'text') => {
    const editor = editorRef.current;
    if (!editor || !activeNote) return;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const selected = activeNote.content.slice(start, end) || placeholder;
    const nextContent =
      activeNote.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      activeNote.content.slice(end);
    updateActiveNote({ content: nextContent });
    requestAnimationFrame(() => {
      editor.focus();
      editor.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    });
  };

  const insertLinePrefix = (prefix: string) => {
    const editor = editorRef.current;
    if (!editor || !activeNote) return;
    const start = editor.selectionStart;
    const lineStart = activeNote.content.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
    const nextContent =
      activeNote.content.slice(0, lineStart) +
      prefix +
      activeNote.content.slice(lineStart);
    updateActiveNote({ content: nextContent });
    requestAnimationFrame(() => {
      editor.focus();
      editor.setSelectionRange(start + prefix.length, start + prefix.length);
    });
  };

  const applyTextStyle = (style: string) => {
    if (style === 'heading-1') insertLinePrefix('# ');
    if (style === 'heading-2') insertLinePrefix('## ');
    if (style === 'quote') insertLinePrefix('> ');
    if (style === 'code') applyTextFormat('`', '`', 'code');
  };

  return (
    <div className="flex max-md:flex-col h-full w-full overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#121214] dark:text-zinc-100 transition-colors">
      <aside className="w-80 md:max-lg:w-64 max-md:w-full max-md:h-64 flex flex-col h-full bg-slate-100 dark:bg-[#16161a] border-r border-slate-200 dark:border-zinc-800 shrink-0">
        <div className="p-4 space-y-3 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#18181c]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black text-slate-900 dark:text-white">Notes</h2>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                {notes.length} {notes.length === 1 ? 'note' : 'notes'}
              </p>
            </div>
            {canEditNotes && (
              <button
                type="button"
                onClick={handleCreateNote}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition-colors hover:bg-blue-500"
                aria-label="Create note"
                title="Create note"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {visibleNotes.map((note) => {
            const isSelected = note.id === activeNote?.id;
            const project = projects.find((item) => item.id === note.projectId);
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setSelectedNoteId(note.id)}
                className={`group w-full text-left p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                    : 'bg-white dark:bg-zinc-800/40 hover:bg-slate-200/70 dark:hover:bg-zinc-800/80 border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`font-extrabold text-xs line-clamp-2 leading-snug ${isSelected ? 'text-white' : 'text-slate-900 dark:text-zinc-100'}`}>
                    {note.title.trim() || 'Untitled note'}
                  </div>
                  {note.pinned && (
                    <Pin className={`h-3.5 w-3.5 shrink-0 fill-current ${isSelected ? 'text-blue-100' : 'text-blue-500'}`} />
                  )}
                </div>
                <div className={`mt-1 text-xs truncate font-normal ${isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-zinc-400'}`}>
                  {getPreview(note.content)}
                </div>
                <div className={`mt-2 flex items-center justify-between gap-2 text-[10px] font-semibold ${isSelected ? 'text-blue-200' : 'text-slate-400 dark:text-zinc-500'}`}>
                  <span className="inline-flex min-w-0 items-center gap-1 truncate">
                    <Clock3 className="h-3 w-3 shrink-0" />
                    {formatEditedTime(note)}
                  </span>
                  {project && <span className="truncate">{project.name}</span>}
                </div>
              </button>
            );
          })}

          {visibleNotes.length === 0 && (
            <div className="px-4 py-10 text-center">
              <FileText className="mx-auto h-7 w-7 text-slate-300 dark:text-zinc-700" />
              <p className="mt-3 text-xs font-extrabold text-slate-700 dark:text-zinc-300">
                {notes.length === 0 ? 'No notes yet' : 'No matching notes'}
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-zinc-500">
                {notes.length === 0 ? 'Create your first note to get started.' : 'Try a different search phrase.'}
              </p>
            </div>
          )}
        </div>
      </aside>

      <section className="flex-1 flex flex-col h-full bg-white dark:bg-[#121214] overflow-hidden">
        {activeNote ? (
          <>
            {canEditNotes ? (
            <div className="flex items-center justify-between gap-4 px-6 max-md:px-3 py-2.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-[#151518] shrink-0 text-xs shadow-xs overflow-x-auto">
              <div className="flex items-center gap-1 text-slate-700 dark:text-zinc-300 shrink-0">
                <label className="relative">
                  <select
                    defaultValue="normal"
                    onChange={(event) => {
                      applyTextStyle(event.target.value);
                      event.target.value = 'normal';
                    }}
                    className="appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-xs font-bold text-slate-800 shadow-xs outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                    aria-label="Text style"
                  >
                    <option value="normal">Normal text</option>
                    <option value="heading-1">Heading 1</option>
                    <option value="heading-2">Heading 2</option>
                    <option value="quote">Quote</option>
                    <option value="code">Inline code</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-zinc-400" />
                </label>

                <div className="h-4 w-px bg-slate-200 dark:bg-zinc-800 mx-1" />

                <button type="button" onClick={() => applyTextFormat('**')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Bold">
                  <Bold className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => applyTextFormat('_')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Italic">
                  <Italic className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => applyTextFormat('<u>', '</u>')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Underline">
                  <Underline className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => applyTextFormat('[', '](https://)', 'link text')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Link">
                  <LinkIcon className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => insertLinePrefix('- [ ] ')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Checklist">
                  <CheckSquare className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => insertLinePrefix('- ')} className="p-2 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg hover:text-slate-900 dark:hover:text-white" title="Bullet list">
                  <List className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <span className="mr-2 hidden items-center gap-1.5 text-[11px] font-semibold text-emerald-600 sm:inline-flex dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5" />
                  Autosaved
                </span>
                <button
                  type="button"
                  onClick={handleTogglePinned}
                  className={`p-2 rounded-lg transition-colors ${
                    activeNote.pinned
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'text-slate-500 hover:bg-slate-200 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                  aria-pressed={Boolean(activeNote.pinned)}
                  title={activeNote.pinned ? 'Unpin note' : 'Pin note'}
                >
                  <Pin className={`h-4 w-4 ${activeNote.pinned ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={handleDeleteNote}
                  className="p-2 rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                  title="Delete note"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            ) : (
              <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-3 text-xs font-bold text-slate-500 dark:border-zinc-800 dark:bg-[#151518] dark:text-zinc-400">
                Read-only access
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col px-10 py-8 max-md:px-5 max-md:py-6">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(event) => updateActiveNote({ title: event.target.value })}
                  readOnly={!canEditNotes}
                  className="w-full text-3xl font-black bg-transparent border-none text-slate-950 dark:text-zinc-100 placeholder-slate-300 dark:placeholder-zinc-700 focus:outline-none tracking-tight selection:bg-blue-600 selection:text-white"
                  placeholder="Untitled note"
                  aria-label="Note title"
                />

                <div className="mt-3 flex items-center gap-3 border-b border-slate-100 pb-5 text-[11px] font-semibold text-slate-400 dark:border-zinc-800 dark:text-zinc-500">
                  <span>{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
                  <span>•</span>
                  <span>{activeNote.content.length} characters</span>
                  <span>•</span>
                  <span>Edited {formatEditedTime(activeNote).toLowerCase()}</span>
                </div>

                <textarea
                  ref={editorRef}
                  value={activeNote.content}
                  onChange={(event) => updateActiveNote({ content: event.target.value })}
                  readOnly={!canEditNotes}
                  className="mt-6 min-h-[28rem] flex-1 w-full resize-none border-none bg-transparent text-[15px] font-medium leading-7 tracking-tight text-slate-700 outline-none placeholder-slate-300 selection:bg-blue-600 selection:text-white dark:text-zinc-300 dark:placeholder-zinc-700"
                  placeholder="Start writing…"
                  aria-label="Note content"
                  spellCheck
                />
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-base font-black text-slate-900 dark:text-white">Create your first note</h2>
            <p className="mt-1 max-w-sm text-xs font-medium text-slate-500 dark:text-zinc-400">
              Capture meeting notes, decisions, ideas, and project information in one place.
            </p>
            {canEditNotes && (
              <button
                type="button"
                onClick={handleCreateNote}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-blue-500"
              >
                <Plus className="h-4 w-4" />
                New note
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
