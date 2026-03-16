'use client';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header({ owner, repo }) {
  return (
    <header className="h-12 flex items-center px-4 gap-3
                        bg-surface border-b border-border
                        flex-shrink-0">

      {/* Logo */}
      <Link href="/"
            className="flex items-center gap-2
                        no-underline group">
        <span className="text-accent text-base font-semibold
                          group-hover:text-accent-hover
                          transition-colors duration-120">
          GitReplay
        </span>
      </Link>

      {/* Repo info — only when viewing a repo */}
      {owner && repo && (
        <>
          <span className="text-subtle text-sm">/</span>
          <span className="text-sm text-muted">
            <span className="text-subtle">{owner}</span>
            <span className="text-subtle mx-1">/</span>
            <span className="text-text font-medium">{repo}</span>
          </span>
        </>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <ThemeToggle />
    </header>
  );
}