// components/ThemeToggle.jsx
import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from '@primer/octicons-react';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    localStorage.getItem('gr_theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gr_theme', theme);
  }, [theme]);

  return (
    <button className="theme-toggle" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? <MoonIcon size={16} /> : <SunIcon size={16} />}
    </button>
  );
}