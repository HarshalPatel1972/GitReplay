'use client';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('gr_theme');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('gr_theme', next ? 'dark' : 'light');
  }

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 flex items-center justify-center
                  rounded-md border border-border
                  bg-transparent text-muted
                  hover:bg-[var(--color-accent-subtle)]
                  hover:text-accent hover:border-accent
                  transition-all duration-120"
      title={dark ? 'Switch to light mode'
                   : 'Switch to dark mode'}>
      {dark ? '☀' : '☽'}
    </button>
  );
}