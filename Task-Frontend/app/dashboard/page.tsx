'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, RefreshCw } from 'lucide-react';
import AuthGuard from '@/components/auth/AuthGuard';
import Navbar from '@/components/layout/Navbar';
import TaskCard from '@/components/tasks/TaskCard';
import TaskForm from '@/components/tasks/TaskForm';
import DeleteConfirm from '@/components/tasks/DeleteConfirm';
import FilterBar from '@/components/tasks/FilterBar';
import StatsBar from '@/components/tasks/StatsBar';
import EmptyState from '@/components/tasks/EmptyState';
import { useTasks } from '@/hooks/useTasks';
import { Task } from '@/types';
import { CreateTaskPayload } from '@/lib/tasks';
import { getErrorMessage } from '@/lib/utils';

type Modal = 'create' | 'edit' | 'delete' | null;

export default function DashboardPage() {
  const { tasks, allTasks, loading, filters, setFilters, fetchTasks, createTask, updateTask, deleteTask, toggleTask } = useTasks();

  const [modal, setModal] = useState<Modal>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const openCreate = () => { setActiveTask(null); setModal('create'); };
  const openEdit = (task: Task) => { setActiveTask(task); setModal('edit'); };
  const openDelete = (task: Task) => { setActiveTask(task); setModal('delete'); };
  const closeModal = () => { setModal(null); setActiveTask(null); };

  const handleCreate = async (data: CreateTaskPayload) => {
    setFormLoading(true);
    try { await createTask(data); closeModal(); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setFormLoading(false); }
  };

  const handleUpdate = async (data: CreateTaskPayload) => {
    if (!activeTask) return;
    setFormLoading(true);
    try { await updateTask(activeTask.id, data); closeModal(); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setFormLoading(false); }
  };

  const handleDelete = async () => {
    if (!activeTask) return;
    setFormLoading(true);
    try { await deleteTask(activeTask.id); closeModal(); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setFormLoading(false); }
  };

  const handleToggle = async (task: Task) => {
    try { await toggleTask(task); }
    catch (err) { toast.error(getErrorMessage(err)); }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try { await fetchTasks(); } finally { setRefreshing(false); }
  };

  const hasFilters = !!(filters.search || filters.status);

  return (
    <AuthGuard>
      <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
        <Navbar />

        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>My Tasks</h1>
              <p className="text-sm mt-0.5" style={{ color: 'var(--text-3)' }}>
                {allTasks.length === 0 ? 'No tasks yet' : `${allTasks.length} task${allTasks.length !== 1 ? 's' : ''} total`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handleRefresh} disabled={refreshing} className="btn-ghost p-2.5 !px-2.5 rounded-xl" title="Refresh">
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
              </button>
              <button onClick={openCreate} className="btn-primary">
                <Plus size={16} />
                <span className="hidden sm:inline">New Task</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          {allTasks.length > 0 && <div className="mb-6"><StatsBar tasks={allTasks} /></div>}

          {/* Filters */}
          <div className="mb-6">
            <FilterBar filters={filters} onChange={setFilters} total={allTasks.length} filtered={tasks.length} />
          </div>

          {/* Task list */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="card p-5 animate-pulse flex gap-4" style={{ animationDelay: `${i * 0.06}s` }}>
                  <div className="w-5 h-5 rounded-full shrink-0 mt-0.5" style={{ background: 'var(--bg-3)' }} />
                  <div className="flex-1">
                    <div className="h-4 rounded-lg mb-2" style={{ background: 'var(--bg-3)', width: `${50 + i * 10}%` }} />
                    <div className="h-3 rounded-lg w-20" style={{ background: 'var(--bg-3)' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <EmptyState filtered={hasFilters} onAdd={openCreate} />
          ) : (
            <div className="space-y-3">
              {tasks.map((task, i) => (
                <div key={task.id} style={{ animationDelay: `${i * 0.04}s` }}>
                  <TaskCard task={task} onEdit={openEdit} onDelete={openDelete} onToggle={handleToggle} />
                </div>
              ))}
            </div>
          )}
        </main>

        {(modal === 'create' || modal === 'edit') && (
          <TaskForm task={activeTask} onSubmit={modal === 'create' ? handleCreate : handleUpdate} onClose={closeModal} loading={formLoading} />
        )}
        {modal === 'delete' && activeTask && (
          <DeleteConfirm task={activeTask} onConfirm={handleDelete} onCancel={closeModal} loading={formLoading} />
        )}
      </div>
    </AuthGuard>
  );
}
