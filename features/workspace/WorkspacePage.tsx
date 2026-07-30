"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  initialTasks, 
  getInitials, 
  getRandomColor, 
  Task,
  TaskType,
  projects,
} from '@/data/workspace';

import DualSidebar from '@/components/layout/DualSidebar';
import Header from '@/components/layout/Header';
import TableView from '@/features/tasks/components/TableView';
import KanbanView from '@/features/tasks/components/KanbanView';
import CalendarView from '@/features/calendar/components/CalendarView';
import NotesView from '@/features/notes/components/NotesView';
import MembersView from '@/features/members/components/MembersView';
import KpiView from '@/features/kpi/components/KpiView';
import RequirementsView from '@/features/requirements/components/RequirementsView';
import CapacityView from '@/features/capacity/components/CapacityView';
import DropdownPopover from '@/components/overlays/DropdownPopover';
import TaskModal from '@/features/tasks/components/TaskModal';
import MiniConversationModal from '@/components/overlays/MiniConversationModal';
import { NotificationItem } from '@/components/overlays/NotificationPopover';
import { useGlobalSearch } from '@/features/search/SearchContext';
import { WorkspaceTool } from '@/config/routes';
import { useAuth } from '@/features/auth/AuthContext';

function WorkspaceContent({ activeTool }: { activeTool: WorkspaceTool }) {
  const searchParams = useSearchParams();
  const requestedProjectId = searchParams.get('project');
  const initialProjectId = projects.some((project) => project.id === requestedProjectId)
    ? requestedProjectId!
    : projects[0]?.id ?? 'proj-1';

  const [currentTab, setCurrentTab] = useState<'table' | 'kanban'>('table');
  const [currentProjectId, setCurrentProjectId] = useState(initialProjectId);
  const requestedSubProjectId = searchParams.get('subproject');
  const initialSubProjectId = projects
    .find((project) => project.id === initialProjectId)
    ?.subProjects.some((subproject) => subproject.id === requestedSubProjectId)
      ? requestedSubProjectId!
      : undefined;
  const [currentSubProjectId, setCurrentSubProjectId] = useState<string | undefined>(initialSubProjectId);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const { query: searchQuery } = useGlobalSearch();
  const { can } = useAuth();
  
  const [isFilterBarOpen, setIsFilterBarOpen] = useState(false);
  const [groupBy, setGroupBy] = useState('Status category');
  const [sortBy, setSortBy] = useState('Manual sorting');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Mini conversation modal state
  const [isMiniConvoOpen, setIsMiniConvoOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);
  
  const [dropdownConfig, setDropdownConfig] = useState<{
    type: string;
    taskId: string | null;
    top: number;
    left: number;
    origin: string;
  } | null>(null);

  // Filter tasks by project, subproject, and search term
  const filteredTasks = tasks.filter((task) => {
    if (currentSubProjectId) {
      if (task.subProjectId !== currentSubProjectId) return false;
    } else if (currentProjectId) {
      if (task.projectId !== currentProjectId) return false;
    }

    if (searchQuery) {
      const term = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(term) ||
        task.id.toLowerCase().includes(term) ||
        task.assignee.toLowerCase().includes(term) ||
        (task.reporter && task.reporter.toLowerCase().includes(term))
      );
    }
    return true;
  });

  const handleDropdownOpen = (e: React.MouseEvent, type: string, taskId: string | null = null) => {
    e.stopPropagation();
    if (!can('task:update')) return;
    if (dropdownConfig && dropdownConfig.type === type && dropdownConfig.taskId === taskId) {
      setDropdownConfig(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    
    let top = 0;
    let origin = '';
    
    if (spaceBelow < 250 && spaceAbove > spaceBelow) {
      top = rect.top - 8;
      origin = 'bottom left';
    } else {
      top = rect.bottom + 8;
      origin = 'top left';
    }
    
    setDropdownConfig({ type, taskId, top, left: rect.left, origin });
  };

  useEffect(() => {
    const closeDropdown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-dropdown-popover]') || target.closest('[data-dropdown-trigger]')) {
        return;
      }
      setDropdownConfig(null);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownConfig(null);
        setIsModalOpen(false);
        setIsMiniConvoOpen(false);
      }
    };

    document.addEventListener('click', closeDropdown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', closeDropdown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const updateTaskAttribute = <K extends keyof Task>(taskId: string, field: K, value: Task[K]) => {
    if (!can('task:update')) return;
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const updated = { ...t, [field]: value };
        if (field === 'reqType' || field === 'typeTag') {
          const typeTag = String(value) as TaskType;
          updated.typeTag = typeTag;
          updated.reqType = typeTag === 'Testing'
            ? 'technical'
            : typeTag === 'Feature'
              ? 'functional'
              : 'task';
        }
        return updated;
      })
    );
    setDropdownConfig(null);
  };

  const updateTaskAssignee = (taskId: string, name: string) => {
    if (!can('task:update')) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              assignee: name,
              initials: getInitials(name),
              color: getRandomColor(name),
            }
          : t
      )
    );
    setDropdownConfig(null);
  };

  const openNewTask = () => {
    if (!can('task:create')) return;
    setEditingTaskId(null);
    setIsModalOpen(true);
  };

  const openTask = (taskId: string) => {
    if (!can('task:update')) return;
    setEditingTaskId(taskId);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 font-sans overflow-hidden transition-colors selection:bg-blue-600/30 selection:text-blue-200">
      {/* Dual Sidebar Layout */}
      <DualSidebar
        activeTool={activeTool}
        currentProjectId={currentProjectId}
        currentSubProjectId={currentSubProjectId}
        onProjectChange={(pId, subId) => {
          setCurrentProjectId(pId);
          setCurrentSubProjectId(subId);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-lg:flex-none max-lg:w-full min-w-0 flex flex-col h-screen overflow-hidden relative bg-slate-50 dark:bg-[#121214] transition-colors">
        {/* Top Header Bar */}
        <Header
          activeTool={activeTool}
          currentTab={currentTab}
          onTabChange={(tab) => setCurrentTab(tab as 'table' | 'kanban')}
          onNewTaskClick={openNewTask}
          isFilterBarOpen={isFilterBarOpen}
          onToggleFilterBar={() => setIsFilterBarOpen((prev) => !prev)}
          onNotificationClick={(item) => {
            setSelectedNotification(item);
            setIsMiniConvoOpen(true);
          }}
        />

        {/* Dynamic Tool Views */}
        <div className="flex-1 min-w-0 overflow-hidden relative flex flex-col">
          {activeTool === 'tasks' && (
            currentTab === 'table' ? (
              <TableView
                tasks={filteredTasks}
                onTaskClick={openTask}
                onDropdownOpen={handleDropdownOpen}
                isFilterBarOpen={isFilterBarOpen}
                groupBy={groupBy}
                onGroupByChange={setGroupBy}
                sortBy={sortBy}
                onSortByChange={setSortBy}
              />
            ) : (
              <KanbanView
                tasks={filteredTasks}
                onTaskClick={openTask}
                onDropdownOpen={handleDropdownOpen}
                onTaskMove={(id, newStatus) => updateTaskAttribute(id, 'status', newStatus)}
                onNewTaskClick={openNewTask}
              />
            )
          )}

          {activeTool === 'calendar' && (
            <CalendarView
              tasks={filteredTasks}
              onTaskClick={openTask}
              onNewTaskDate={openNewTask}
            />
          )}

          {activeTool === 'notes' && <NotesView />}

          {activeTool === 'members' && (
            <MembersView 
              currentProjectId={currentProjectId}
              currentSubProjectId={currentSubProjectId}
            />
          )}

          {activeTool === 'kpi' && (
            <KpiView tasks={tasks} />
          )}

          {activeTool === 'requirements' && (
            <RequirementsView tasks={tasks} />
          )}

          {activeTool === 'capacity' && (
            <CapacityView tasks={tasks} />
          )}
        </div>
      </main>

      {/* Dropdown Popover */}
      {dropdownConfig && (
        <DropdownPopover
          config={dropdownConfig}
          currentProjectId={currentProjectId}
          onSelectProject={(pId) => {
            setCurrentProjectId(pId);
            setCurrentSubProjectId(undefined);
            setDropdownConfig(null);
          }}
          onUpdateAttribute={updateTaskAttribute}
          onUpdateAssignee={updateTaskAssignee}
        />
      )}

      {/* Task Modal */}
      {(can('task:create') || can('task:update')) && (
        <TaskModal
          key={editingTaskId ?? 'new-task'}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTaskId(null);
          }}
          task={tasks.find((t) => t.id === editingTaskId) || null}
          onSave={(updatedTask) => {
            const existingTask = tasks.some((task) => task.id === updatedTask.id);
            const allowed = existingTask ? can('task:update') : can('task:create');
            if (!allowed) return;

            setTasks((currentTasks) =>
              existingTask
                ? currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
                : [...currentTasks, updatedTask],
            );
          }}
        />
      )}

      {/* Mini Conversation Modal — opens on notification click */}
      <MiniConversationModal
        isOpen={isMiniConvoOpen}
        onClose={() => setIsMiniConvoOpen(false)}
        selectedNotification={selectedNotification}
      />
    </div>
  );
}

export default function WorkspacePage({ activeTool }: { activeTool: WorkspaceTool }) {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-white font-bold">Loading...</div>}>
      <WorkspaceContent activeTool={activeTool} />
    </Suspense>
  );
}
