import { ClipboardList } from 'lucide-react';

interface EmptyStateProps {
  filtered?: boolean;
  onAdd?: () => void;
}

export default function EmptyState({ filtered, onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center fade-in">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: 'var(--bg-3)', border: '1px solid var(--border)' }}
      >
        <ClipboardList size={28} style={{ color: 'var(--text-3)' }} />
      </div>
      <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
        {filtered ? 'No tasks found' : 'No tasks yet'}
      </h3>
      <p className="text-sm mb-6 max-w-xs" style={{ color: 'var(--text-3)' }}>
        {filtered
          ? 'Try adjusting your filters or search query.'
          : 'Create your first task to get started with TaskFlow.'}
      </p>
      {!filtered && onAdd && (
        <button onClick={onAdd} className="btn-primary">
          + Add your first task
        </button>
      )}
    </div>
  );
}
