import { Task } from '@/types';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

export default function StatsBar({ tasks }: { tasks: Task[] }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'Total', value: total, icon: ListTodo, color: 'var(--accent)' },
        { label: 'Active', value: active, icon: Circle, color: 'var(--in_progress)' },
        { label: 'Completed', value: completed, icon: CheckCircle2, color: 'var(--completed)' },
      ].map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="card p-4 flex items-center gap-3" style={{ background: 'var(--bg-2)' }}>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
            <Icon size={16} style={{ color }} />
          </div>
          <div>
            <p className="text-xl font-bold leading-none" style={{ fontFamily: 'var(--font-display)', color }}>{value}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{label}</p>
          </div>
        </div>
      ))}

      {total > 0 && (
        <div className="col-span-3 card p-4" style={{ background: 'var(--bg-2)' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-2)', fontFamily: 'var(--font-display)' }}>Progress</span>
            <span className="text-xs font-bold" style={{ color: 'var(--completed)' }}>{rate}%</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-3)' }}>
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${rate}%`, background: 'linear-gradient(90deg, var(--accent), var(--completed))' }} />
          </div>
        </div>
      )}
    </div>
  );
}
