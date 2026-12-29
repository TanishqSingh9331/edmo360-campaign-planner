'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = window.localStorage.getItem('edmo360-theme');
    const isDark = saved ? saved === 'dark' : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    window.localStorage.setItem('edmo360-theme', next ? 'dark' : 'light');
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark and bright theme"
      title={dark ? 'Switch to Bright mode' : 'Switch to Dark mode'}
      className={`group relative inline-flex items-center gap-2 rounded-full border px-1.5 py-1 text-xs font-semibold transition-all duration-300 active:scale-95 ${
        dark
          ? 'border-cyan-400/40 bg-slate-900/90 text-cyan-200 shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] hover:border-cyan-300'
          : 'border-indigo-200 bg-white text-indigo-700 shadow-sm hover:border-indigo-400 hover:shadow-md'
      } ${className}`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-all duration-500 ${
          dark
            ? 'bg-gradient-to-tr from-indigo-500 via-cyan-400 to-emerald-400 text-slate-950 rotate-0 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
            : 'bg-gradient-to-tr from-amber-400 to-orange-400 text-white rotate-180 shadow-[0_0_12px_rgba(251,191,36,0.7)]'
        }`}
      >
        {mounted && !dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </span>
      <span className="pr-2 tracking-wide">
        {mounted && !dark ? 'Bright' : 'Dark'}
      </span>
    </button>
  );
}
