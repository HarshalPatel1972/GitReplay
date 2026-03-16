'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { parseGitHubUrl } from '@/lib/url';

export default function Landing() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseGitHubUrl(input);
    if (!parsed) {
      setError('Please enter a valid GitHub repo URL');
      return;
    }
    router.push(`/${parsed.owner}/${parsed.repo}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <main className="flex-1 flex flex-col items-center
                        justify-center px-6 gap-4">

        {/* Title */}
        <h1 className="text-4xl font-semibold text-text
                        tracking-tight">
          GitReplay
        </h1>

        {/* Subtitle */}
        <p className="text-base text-muted text-center
                       leading-relaxed">
          Every version of your website.<br />
          One click away.
        </p>

        {/* Input form */}
        <form onSubmit={handleSubmit}
              className="w-full max-w-md mt-2">
          <div className={`flex rounded-lg border
                          bg-surface overflow-hidden
                          transition-all duration-120
                          focus-within:border-accent
                          focus-within:ring-2
                          focus-within:ring-[var(--color-accent-border)]
                          ${error ? 'border-red-400'
                                  : 'border-border'}`}>
            <input
              type="text"
              value={input}
              onChange={e => { setInput(e.target.value);
                               setError(''); }}
              placeholder="github.com/username/repo"
              autoFocus
              className="flex-1 px-4 h-10 bg-transparent
                          text-sm text-text outline-none
                          placeholder:text-subtle"
            />
            <button
              type="submit"
              className="w-10 h-10 flex items-center
                          justify-center bg-accent
                          hover:bg-accent-hover text-white
                          transition-colors duration-120
                          border-l border-border flex-shrink-0">
              →
            </button>
          </div>
          {error && (
            <p className="mt-2 text-xs text-red-500 pl-1">
              {error}
            </p>
          )}
        </form>

        {/* Example repos */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-subtle">
            Try it with:
          </span>
          {[
            { owner: 'HarshalPatel1972',
              repo: 'FirstDevelopment' },
            { owner: 'HarshalPatel1972',
              repo: 'Glance' },
          ].map(({ owner, repo }) => (
            <button
              key={repo}
              onClick={() => router.push(`/${owner}/${repo}`)}
              className="text-xs px-3 py-1 rounded-full
                          border border-border bg-surface
                          text-muted hover:text-text
                          hover:border-accent
                          hover:bg-[var(--color-accent-subtle)]
                          transition-all duration-120">
              {repo}
            </button>
          ))}
        </div>

      </main>
    </div>
  );
}