'use client';
import { useEffect, useRef, useState } from 'react';
import { getRepoTypeMessage } from '@/lib/detect';
import { getShortSha, formatDate } from '@/lib/url';

const PROXY = process.env.NEXT_PUBLIC_PROXY_URL ??
  'https://gitreplay-preview.workers.dev';

export default function PreviewPanel({
  owner,
  repo,
  sha,
  repoType,
  commit,
  onOlder,
  onNewer,
  hasOlder,
  hasNewer,
  loading,
  error,
}) {
  const iframeRef = useRef(null);
  const previewUrl = sha && repoType === 'static'
    ? `${PROXY}/${owner}/${repo}/${sha}/index.html`
    : null;

  // Force iframe reload when URL changes
  useEffect(() => {
    if (iframeRef.current && previewUrl) {
      iframeRef.current.src = previewUrl;
    }
  }, [previewUrl]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden
                     bg-bg min-w-0">

      {/* Preview area */}
      <div className="flex-1 relative overflow-hidden">

        {/* Empty state */}
        {!sha && !loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-3
                           bg-bg">
            <svg width="32" height="32" viewBox="0 0 16 16"
                 className="text-subtle fill-current">
              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75
                        0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5
                        a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714
                        1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1
                        2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486
                        2.486 0 0 1 4.5 9h8V1.5Z"/>
            </svg>
            <p className="text-sm text-muted">
              Select a commit to preview
            </p>
            <p className="text-xs text-subtle">
              ← Choose from the history on the left
            </p>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-3
                           bg-bg z-10">
            <div className="w-5 h-5 rounded-full border-2
                             border-border border-t-accent
                             animate-spin" />
            <p className="text-sm text-muted">
              Loading preview...
            </p>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-2
                           bg-bg z-10 p-10 text-center">
            <p className="text-sm font-semibold text-text">
              {error.title ?? 'Something went wrong'}
            </p>
            <p className="text-sm text-muted max-w-sm
                           leading-relaxed">
              {error.body ?? error}
            </p>
          </div>
        )}

        {/* Framework repo — no preview available */}
        {sha && !loading && !error &&
         repoType && repoType !== 'static' && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-2
                           bg-bg z-10 p-10 text-center">
            <div className="w-8 h-8 rounded-full
                             bg-[var(--color-accent-subtle)]
                             flex items-center justify-center
                             text-accent text-base mb-1">
              ⚡
            </div>
            <p className="text-sm font-semibold text-text">
              {getRepoTypeMessage(repoType).title}
            </p>
            <p className="text-sm text-muted max-w-sm
                           leading-relaxed">
              {getRepoTypeMessage(repoType).body}
            </p>
            <p className="text-xs text-subtle mt-2">
              See the Commit Story below ↓
            </p>
          </div>
        )}

        {/* The actual iframe */}
        {previewUrl && (
          <iframe
            ref={iframeRef}
            key={previewUrl}
            src={previewUrl}
            title="Website preview"
            className="w-full h-full border-none block
                        bg-white"
          />
        )}

      </div>

      {/* Bottom navigation bar */}
      {sha && commit && (
        <div className="h-10 flex items-center px-3 gap-2
                          bg-surface border-t border-border
                          flex-shrink-0">

          {/* Older */}
          <NavButton
            onClick={onOlder}
            disabled={!hasOlder}>
            ← Older
          </NavButton>

          {/* Center info */}
          <div className="flex-1 flex flex-col items-center
                           overflow-hidden">
            <p className="text-[12px] font-medium text-text
                           truncate w-full text-center">
              {commit.commit.message.split('\n')[0]}
            </p>
            <p className="font-mono text-[11px] text-muted">
              {getShortSha(commit.sha)} ·{' '}
              {formatDate(commit.commit.author.date)}
            </p>
          </div>

          {/* Share */}
          <ShareButton sha={sha} />

          {/* Newer */}
          <NavButton
            onClick={onNewer}
            disabled={!hasNewer}>
            Newer →
          </NavButton>

        </div>
      )}

    </div>
  );
}

function NavButton({ onClick, disabled, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="h-7 px-3 text-[12px] font-medium
                  rounded-md border border-border
                  bg-bg text-text
                  hover:bg-[var(--color-accent-subtle)]
                  hover:border-accent hover:text-accent
                  disabled:opacity-40 disabled:cursor-not-allowed
                  transition-all duration-120 flex-shrink-0">
      {children}
    </button>
  );
}

function ShareButton({ sha }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      onClick={handleShare}
      className={`h-7 px-3 text-[12px] font-medium
                   rounded-md border transition-all duration-120
                   flex-shrink-0
                   ${copied
                     ? 'border-green-500 text-green-600 bg-green-50'
                     : 'border-border bg-bg text-muted ' +
                       'hover:border-accent hover:text-accent ' +
                       'hover:bg-[var(--color-accent-subtle)]'
                   }`}>
      {copied ? '✓ Copied' : '↗ Share'}
    </button>
  );
}