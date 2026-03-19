'use client';

import { useState } from 'react';
import { Zap, LogOut, ChevronDown, Menu, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // User only has email (no name in backend)
  const initials = user?.email?.[0].toUpperCase() ?? '?';
  const displayEmail = user?.email || `User #${user?.id}`;

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        background: 'rgba(10,10,15,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl" style={{ background: 'var(--accent)' }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <span className="font-bold text-base tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            TaskFlow
          </span>
        </div>

        {/* Desktop user menu */}
        <div className="hidden sm:flex items-center gap-3 relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2.5 btn-ghost">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
              style={{ background: 'var(--accent)', color: '#fff', fontFamily: 'var(--font-display)' }}
            >
              {initials}
            </div>
            <span className="text-sm font-medium max-w-[160px] truncate" style={{ color: 'var(--text-2)' }}>
              {displayEmail}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--text-3)' }} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-12 w-56 card p-1 shadow-xl fade-in" style={{ zIndex: 50 }}>
                <div className="px-3 py-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                  <p className="text-xs font-semibold truncate" style={{ color: 'var(--text)' }}>{displayEmail}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>ID: {user?.id}</p>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); logout(); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg mt-1 transition-colors hover:bg-white/5"
                  style={{ color: 'var(--danger)' }}
                >
                  <LogOut size={14} />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="sm:hidden btn-ghost p-2 !px-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden px-4 pb-4 pt-2 fade-in border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
              style={{ background: 'var(--accent)', color: '#fff', fontFamily: 'var(--font-display)' }}
            >
              {initials}
            </div>
            <p className="text-sm font-medium truncate" style={{ color: 'var(--text-2)' }}>{displayEmail}</p>
          </div>
          <button onClick={() => { setMobileOpen(false); logout(); }} className="btn-danger w-full">
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      )}
    </header>
  );
}
