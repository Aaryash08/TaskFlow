export function StatusBadge({ completed }: { completed: boolean }) {
  return completed ? (
    <span className="badge" style={{ color: '#34d399', background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.15)' }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#34d399', boxShadow: '0 0 4px #34d399' }} />
      Completed
    </span>
  ) : (
    <span className="badge" style={{ color: '#9090b0', background: 'rgba(144,144,176,0.08)', border: '1px solid rgba(144,144,176,0.15)' }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#9090b0' }} />
      Active
    </span>
  );
}
