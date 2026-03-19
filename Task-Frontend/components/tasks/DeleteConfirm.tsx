'use client';

import { AlertTriangle } from 'lucide-react';
import { Task } from '@/types';

interface DeleteConfirmProps {
  task: Task;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteConfirm({ task, onConfirm, onCancel, loading }: DeleteConfirmProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 fade-in" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} onClick={onCancel} />
      <div className="card relative w-full max-w-sm p-6 slide-up text-center" style={{ zIndex: 10 }}>
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4" style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)' }}>
          <AlertTriangle size={22} style={{ color: 'var(--danger)' }} />
        </div>
        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Delete Task?</h3>
        <p className="text-sm mb-6" style={{ color: 'var(--text-2)' }}>
          <span className="font-semibold" style={{ color: 'var(--text)' }}>&ldquo;{task.title}&rdquo;</span>{' '}will be permanently deleted.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-ghost flex-1">Cancel</button>
          <button onClick={onConfirm} disabled={loading} className="btn-danger flex-1">
            {loading ? (
              <span className="flex items-center gap-2 justify-center">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Deleting...
              </span>
            ) : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
