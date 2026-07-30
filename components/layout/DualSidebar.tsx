"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  CheckSquare, 
  Calendar as CalendarIcon, 
  FileText, 
  Users, 
  Briefcase, 
  ChevronDown, 
  ChevronRight,
  Folder, 
  FolderOpen,
  Layers,
  PanelLeftClose, 
  PanelLeftOpen,
  TrendingUp,
  ClipboardList,
  Gauge,
  Menu,
  X,
} from 'lucide-react';
import { projects } from '@/data/workspace';
import { WorkspaceTool, workspaceRoutes } from '@/config/routes';

interface DualSidebarProps {
  activeTool?: WorkspaceTool;
  onToolChange?: (tool: WorkspaceTool) => void;
  currentProjectId?: string;
  onProjectChange?: (projId: string, subProjectId?: string) => void;
  currentSubProjectId?: string;
}

export default function DualSidebar({
  activeTool = 'tasks',
  onToolChange,
  currentProjectId = 'proj-1',
  onProjectChange,
  currentSubProjectId
}: DualSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isToolsCollapsed, setIsToolsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({
    'proj-1': true,
    'proj-2': true,
    'proj-3': true
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (workspaceRef.current && !workspaceRef.current.contains(e.target as Node)) {
        setIsWorkspaceDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsWorkspaceDropdownOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleExpand = (e: React.MouseEvent, projId: string) => {
    e.stopPropagation();
    setExpandedProjects(prev => ({ ...prev, [projId]: !prev[projId] }));
  };

  const handleToolClick = (tool: WorkspaceTool) => {
    if (onToolChange) onToolChange(tool);
    setIsMobileOpen(false);
    router.push(workspaceRoutes[tool]);
  };

  const handleProjectClick = (projId: string, subId?: string) => {
    if (onProjectChange) onProjectChange(projId, subId);
    setIsMobileOpen(false);
    const params = new URLSearchParams({ project: projId });
    if (subId) params.set('subproject', subId);
    router.push(`${workspaceRoutes.tasks}?${params.toString()}`);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsMobileOpen((open) => !open)}
        className={`lg:hidden fixed top-3 z-[120] w-10 h-10 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-700 dark:text-zinc-100 shadow-lg flex items-center justify-center ${
          isMobileOpen ? 'right-10' : 'left-3'
        }`}
        aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isMobileOpen}
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {isMobileOpen && (
        <button
          type="button"
          className="lg:hidden fixed inset-0 z-[100] bg-black/60 backdrop-blur-[2px]"
          onClick={() => setIsMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`flex h-screen select-none font-sans shrink-0 border-r border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#141417] text-slate-800 dark:text-zinc-200 transition-transform lg:transition-colors max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-[110] max-lg:w-[min(22rem,calc(100vw-2rem))] max-lg:overflow-hidden max-lg:shadow-2xl ${
          isMobileOpen ? 'max-lg:translate-x-0' : 'max-lg:-translate-x-full'
        }`}
        aria-label="Workspace navigation"
      >
      {/* -------------------------------------------------------------------- */}
      {/* PRIMARY LEFT SIDEBAR (Workspace Navigation)                          */}
      {/* -------------------------------------------------------------------- */}
      <div className="w-56 max-lg:w-52 flex flex-col h-full bg-slate-100/90 dark:bg-[#141417] border-r border-slate-200 dark:border-zinc-800 px-3.5 py-4">
        {/* Workspace Dropdown Header */}
        <div className="relative mb-5" ref={workspaceRef}>
          <button
            onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-200/80 dark:hover:bg-zinc-800/80 transition-colors text-slate-900 dark:text-zinc-100 font-bold text-sm group shadow-xs border border-slate-200/60 dark:border-zinc-800"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-7 h-7 rounded-lg bg-blue-600 font-extrabold text-white text-xs flex items-center justify-center shrink-0 shadow-sm">
                DT
              </div>
              <span className="truncate font-extrabold text-sm tracking-tight text-slate-900 dark:text-white">Digital Team</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-zinc-400 group-hover:text-slate-800 dark:group-hover:text-zinc-200 shrink-0" />
          </button>

          {isWorkspaceDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 w-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl shadow-xl py-2 z-50">
              <div className="px-3.5 py-1.5 text-xs font-bold text-slate-400 dark:text-zinc-400 border-b border-slate-100 dark:border-zinc-700/60 uppercase tracking-wider">
                Workspaces
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceDropdownOpen(false);
                  if (pathname !== workspaceRoutes.tasks) router.push(workspaceRoutes.tasks);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 flex items-center gap-2.5 text-xs font-bold"
              >
                <div className="w-5 h-5 rounded bg-blue-600 text-[10px] text-white flex items-center justify-center font-bold">DT</div>
                Digital Team
              </button>
              <button 
                onClick={() => {
                  setIsWorkspaceDropdownOpen(false);
                  if (pathname !== workspaceRoutes.tasks) router.push(workspaceRoutes.tasks);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 flex items-center gap-2.5 text-xs font-bold"
              >
                <div className="w-5 h-5 rounded bg-purple-600 text-[10px] text-white flex items-center justify-center font-bold">QA</div>
                QA Testing Team
              </button>
            </div>
          )}
        </div>

        {/* Navigation Items */}
        <div className="space-y-1 mb-6">
          <button 
            onClick={() => router.push('/my-work')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-left font-bold text-sm ${
              pathname === '/my-work'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/90 dark:hover:bg-zinc-800/70'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-cyan-600 text-[10px] font-bold text-white flex items-center justify-center shrink-0 shadow-xs">
              B
            </div>
            <span>My work</span>
          </button>
          <button 
            onClick={() => router.push('/projects')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-left font-bold text-sm ${
              pathname === '/projects'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/90 dark:hover:bg-zinc-800/70'
            }`}
          >
            <Briefcase className={`w-4.5 h-4.5 shrink-0 ${pathname === '/projects' ? 'text-white' : 'text-slate-500 dark:text-zinc-400'}`} />
            <span>All projects</span>
          </button>
        </div>

        {/* Section: Teams */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 dark:text-zinc-500 mb-2 px-2 tracking-wider uppercase">
            <span>Teams</span>
            <ChevronDown className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
          </div>
          <div className="pl-2 space-y-1">
            <button 
              onClick={() => router.push('/team')}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm font-semibold ${
                pathname === '/team'
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-200/70 dark:hover:bg-zinc-800/50'
              }`}
            >
              Intern
            </button>
          </div>
        </div>

        {/* Section: Projects & Nested Subprojects */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 dark:text-zinc-500 mb-2 px-2 tracking-wider uppercase">
            <span>Projects & Subprojects</span>
          </div>

          <div className="space-y-1.5">
            {projects.map((proj) => {
              const isProjectSelected = proj.id === currentProjectId && !currentSubProjectId;
              const isExpanded = expandedProjects[proj.id];

              return (
                <div key={proj.id} className="space-y-1">
                  {/* Parent Project Item */}
                  <div
                    onClick={() => handleProjectClick(proj.id, undefined)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer transition-colors text-sm font-extrabold ${
                      isProjectSelected
                        ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-zinc-100 border border-blue-200/80 dark:border-zinc-700 shadow-xs'
                        : 'text-slate-800 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-200/60 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      {isExpanded ? (
                        <FolderOpen className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400 shrink-0" />
                      ) : (
                        <Folder className="w-4.5 h-4.5 text-slate-400 dark:text-zinc-500 shrink-0" />
                      )}
                      <span className="truncate">{proj.name}</span>
                    </div>

                    {proj.subProjects && proj.subProjects.length > 0 && (
                      <button
                        onClick={(e) => toggleExpand(e, proj.id)}
                        className="p-0.5 hover:bg-slate-300/60 dark:hover:bg-zinc-700 rounded transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Nested Subprojects List */}
                  {isExpanded && proj.subProjects && (
                    <div className="pl-5 space-y-1 border-l-2 border-slate-200/80 dark:border-zinc-800 ml-3.5 py-0.5">
                      {proj.subProjects.map((sub) => {
                        const isSubSelected = currentSubProjectId === sub.id;

                        return (
                          <button
                            key={sub.id}
                            onClick={() => handleProjectClick(proj.id, sub.id)}
                            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg transition-colors text-left text-xs font-bold ${
                              isSubSelected
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-200/60 dark:hover:bg-zinc-800/50'
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <Layers className={`w-3.5 h-3.5 shrink-0 ${isSubSelected ? 'text-white' : 'text-slate-400 dark:text-zinc-500'}`} />
                              <span className="truncate">{sub.name}</span>
                            </div>

                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${isSubSelected ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400'}`}>
                              {sub.teamMembers.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Panel Toggle Button */}
        <div className="pt-3 border-t border-slate-200 dark:border-zinc-800 mt-auto">
          <button
            onClick={() => setIsToolsCollapsed(!isToolsCollapsed)}
            className="flex items-center gap-2.5 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 px-3 py-2.5 rounded-xl hover:bg-slate-200/80 dark:hover:bg-zinc-800/50 transition-colors w-full text-xs font-bold"
          >
            {isToolsCollapsed ? (
              <>
                <PanelLeftOpen className="w-4.5 h-4.5" />
                <span>Show tools</span>
              </>
            ) : (
              <>
                <PanelLeftClose className="w-4.5 h-4.5" />
                <span>Hide tools</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* SECONDARY SIDEBAR (Tools Sub-Navigation)                            */}
      {/* -------------------------------------------------------------------- */}
      {!isToolsCollapsed && (
        <div className="w-44 max-lg:w-auto max-lg:min-w-0 max-lg:flex-1 flex flex-col h-full bg-white dark:bg-[#18181c] border-r border-slate-200 dark:border-zinc-800 py-4 px-3 transition-all">
          <div className="px-2.5 mb-3 text-xs font-extrabold text-slate-400 dark:text-zinc-500 tracking-wider uppercase">
            Tools
          </div>

          <div className="space-y-2">
            {/* Tasks Tool */}
            <button
              onClick={() => handleToolClick('tasks')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'tasks' && pathname === workspaceRoutes.tasks
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <CheckSquare className={`w-5 h-5 shrink-0 ${activeTool === 'tasks' && pathname === workspaceRoutes.tasks ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Tasks</span>
            </button>

            {/* Calendar Tool */}
            <button
              onClick={() => handleToolClick('calendar')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'calendar' && pathname === workspaceRoutes.calendar
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <CalendarIcon className={`w-5 h-5 shrink-0 ${activeTool === 'calendar' && pathname === workspaceRoutes.calendar ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Calendar</span>
            </button>

            {/* Notes Tool */}
            <button
              onClick={() => handleToolClick('notes')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'notes' && pathname === workspaceRoutes.notes
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <FileText className={`w-5 h-5 shrink-0 ${activeTool === 'notes' && pathname === workspaceRoutes.notes ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Notes</span>
            </button>

            {/* Members Tool */}
            <button
              onClick={() => handleToolClick('members')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'members' && pathname === workspaceRoutes.members
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <Users className={`w-5 h-5 shrink-0 ${activeTool === 'members' && pathname === workspaceRoutes.members ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Members</span>
            </button>

            {/* Divider */}
            <div className="border-t border-slate-100 dark:border-zinc-800 my-1" />

            {/* KPI Tool */}
            <button
              onClick={() => handleToolClick('kpi')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'kpi' && pathname === workspaceRoutes.kpi
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <TrendingUp className={`w-5 h-5 shrink-0 ${activeTool === 'kpi' && pathname === workspaceRoutes.kpi ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>KPI</span>
            </button>

            {/* Requirements Tool */}
            <button
              onClick={() => handleToolClick('requirements')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'requirements' && pathname === workspaceRoutes.requirements
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <ClipboardList className={`w-5 h-5 shrink-0 ${activeTool === 'requirements' && pathname === workspaceRoutes.requirements ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Requirements</span>
            </button>

            {/* Capacity Tool */}
            <button
              onClick={() => handleToolClick('capacity')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-extrabold transition-all ${
                activeTool === 'capacity' && pathname === workspaceRoutes.capacity
                  ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-white shadow-xs border border-blue-200/80 dark:border-zinc-700'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800/40'
              }`}
            >
              <Gauge className={`w-5 h-5 shrink-0 ${activeTool === 'capacity' && pathname === workspaceRoutes.capacity ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-zinc-400'}`} />
              <span>Capacity</span>
            </button>
          </div>
        </div>
      )}
      </aside>
    </>
  );
}
