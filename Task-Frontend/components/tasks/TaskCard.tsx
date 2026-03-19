'use client';

import { useState } from 'react';
import { Edit2, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { Task } from '@/types';
import { StatusBadge } from './TaskBadge';
import { formatDate } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggle: (task: Task) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: TaskCardProps) {
  const [toggling, setToggling] = useState(false);

  const handleToggle = async () => {
    setToggling(true);
    try { await onToggle(task); } finally { setToggling(false); }
  };

  return (
    <div
      className="card p-5 group fade-in flex gap-4 items-start"
      style={{ borderLeft: `3px solid ${task.completed ? 'var(--success)' : 'var(--border-hover)'}` }}
    >
      {/* Toggle checkbox */}
      <button
        onClick={handleToggle}
        disabled={toggling}
        className="mt-0.5 shrink-0 transition-all duration-200 hover:scale-110"
        title={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {toggling ? (
          <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--accent)' }}>
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.3" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : task.completed ? (
          <CheckCircle2 size={20} style={{ color: 'var(--success)' }} />
        ) : (
          <Circle size={20} style={{ color: 'var(--text-3)' }} className="group-hover:text-accent transition-colors" />
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-semibold text-sm leading-snug"
            style={{
              fontFamily: 'var(--font-display)',
              color: task.completed ? 'var(--text-3)' : 'var(--text)',
              textDecoration: task.completed ? 'line-through' : 'none',
            }}
          >
            {task.title}
          </h3>

          {/* Action buttons — visible on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
              style={{ color: 'var(--text-2)' }}
              title="Edit"
            >
              <Edit2 size={13} />
            </button>
            <button
              onClick={() => onDelete(task)}
              className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
              style={{ color: 'var(--danger)' }}
              title="Delete"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <StatusBadge completed={task.completed} />
          <span className="text-xs" style={{ color: 'var(--text-3)' }}>
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
