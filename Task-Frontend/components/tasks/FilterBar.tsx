'use client';

import { Search, X } from 'lucide-react';
import { TaskFilters } from '@/types';

interface FilterBarProps {
  filters: TaskFilters;
  onChange: (filters: TaskFilters) => void;
  total: number;
  filtered: number;
}

export default function FilterBar({ filters, onChange, total, filtered }: FilterBarProps) {
  const hasFilters = !!(filters.search || filters.status);
  const clear = () => onChange({ search: '', status: '' });

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }} />
        <input
          className="input pl-9 text-sm"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
        {filters.search && (
          <button onClick={() => onChange({ ...filters, search: '' })} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }}>
            <X size={14} />
          </button>
        )}
      </div>

      <select
        className="input sm:w-40 text-sm"
        style={{ background: 'var(--bg-3)', border: '1px solid var(--border)', color: 'var(--text)', fontFamily: 'var(--font-body)' }}
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
      >
        <option value="">All Tasks</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      {hasFilters && (
        <button onClick={clear} className="btn-ghost shrink-0"><X size={14} /> Clear</button>
      )}

      {hasFilters && (
        <span className="self-center text-xs px-2.5 py-1 rounded-lg shrink-0" style={{ background: 'var(--bg-3)', color: 'var(--text-2)', border: '1px solid var(--border)' }}>
          {filtered}/{total}
        </span>
      )}
    </div>
  );
}
