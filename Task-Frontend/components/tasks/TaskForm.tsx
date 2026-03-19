'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { Task } from '@/types';
import { CreateTaskPayload } from '@/lib/tasks';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: CreateTaskPayload) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

export default function TaskForm({ task, onSubmit, onClose, loading }: TaskFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateTaskPayload>();

  useEffect(() => {
    reset({ title: task?.title ?? '' });
  }, [task, reset]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 fade-in" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} onClick={onClose} />

      <div className="card relative w-full max-w-md p-6 slide-up" style={{ zIndex: 10 }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            {task ? 'Edit Task' : 'New Task'}
          </h2>
          <button onClick={onClose} className="btn-ghost p-2 !px-2 rounded-lg"><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Task Title *</label>
            <input
              className="input"
              placeholder="What needs to be done?"
              autoFocus
              {...register('title', { required: 'Title is required', minLength: { value: 1, message: 'Title cannot be empty' } })}
            />
            {errors.title && <p className="mt-1 text-xs" style={{ color: 'var(--danger)' }}>{errors.title.message}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Saving...
                </span>
              ) : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
