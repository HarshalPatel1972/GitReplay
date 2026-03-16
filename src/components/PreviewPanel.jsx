// components/PreviewPanel.jsx
import { useEffect, useRef, useState } from 'react';
import { ShareIcon, ArrowLeftIcon, ArrowRightIcon } from '@primer/octicons-react';
import { formatDate, getShortSha } from '../utils/url';
import { getRawFile } from '../utils/github';
import { resolveAndInlineAssets, injectIntoIframe } from '../utils/render';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import './PreviewPanel.css';

export default function PreviewPanel({
  html,
  loading,
  error,
  commit,
  owner,
  repo,
  currentSha,
  onPrev,
  onNext,
  hasPrev,
  hasNext
}) {
  const iframeRef = useRef(null);
  const [shareText, setShareText] = useState('Share');

  useEffect(() => {
    if (iframeRef.current && html && html.length > 0) {
      if (iframeRef.current.classList) {
        iframeRef.current.classList.add('loading');
      }

      if (html.length < 2 * 1024 * 1024) {
        iframeRef.current.removeAttribute('src'); // clear src just in case
        iframeRef.current.srcdoc = html;
      } else {
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        iframeRef.current.removeAttribute('srcdoc'); // clear srcdoc just in case
        iframeRef.current.src = url;
        iframeRef.current.onload = (e) => {
          URL.revokeObjectURL(url);
          if (e.target.classList) {
            e.target.classList.remove('loading');
          }
        };
      }
    }
  }, [html]);

  useEffect(() => {
    async function handleIframeNavigation(event) {
      if (event.data?.type !== 'GITREPLAY_NAVIGATE') return;

      const href = event.data.href;

      // Clean up the path
      const cleanPath = href
        .replace(/^\//, '')     // remove leading slash
        .replace(/\?.*$/, '')   // remove query string
        .replace(/#.*$/, '');   // remove hash

      if (!cleanPath || !cleanPath.endsWith('.html')) return;

      // Fetch and render the new HTML file at the same commit
      try {
        const newHtml = await getRawFile(owner, repo, currentSha, cleanPath);
        const resolved = await resolveAndInlineAssets(newHtml, owner, repo, currentSha);
        injectIntoIframe(iframeRef.current, resolved);
      } catch (err) {
        console.log('Could not load internal page:', cleanPath);
      }
    }

    window.addEventListener('message', handleIframeNavigation);
    return () => window.removeEventListener('message', handleIframeNavigation);
  }, [owner, repo, currentSha]);

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href);
    setShareText('Copied!');
    setTimeout(() => setShareText('Share'), 1500);
  }

  return (
    <div className="preview-panel">

      {/* Preview area */}
      <div className="preview-area">
        {loading && (
          <div className="preview-overlay">
            <LoadingState message="Loading and rendering assets..." />
          </div>
        )}

        {error && !loading && (
          <div className="preview-overlay">
            <ErrorState error={error} />
          </div>
        )}

        <iframe
          ref={iframeRef}
          className="preview-iframe"
          title="Website preview"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            if (e.target.classList) {
              e.target.classList.remove('loading');
            }
          }}
        />
      </div>

      {/* Bottom navigation bar */}
      {commit && (
        <div className="preview-bar">
          <button
            className="preview-nav-btn"
            onClick={onPrev}
            disabled={!hasPrev}
            title="Older commit"
          >
            <ArrowLeftIcon size={14} /> Older
          </button>

          <div className="preview-bar-info">
            <span className="preview-bar-message">
              {commit.commit.message.split('\n')[0]}
            </span>
            <span className="preview-bar-meta">
              {getShortSha(commit.sha)} ·{' '}
              {formatDate(commit.commit.author.date)}
            </span>
          </div>

          <div className="preview-bar-actions">
            <button
              className="preview-share-btn"
              onClick={handleShare}
              title="Copy shareable link"
            >
              {shareText === 'Share' && <ShareIcon size={14} />} {shareText}
            </button>

            <button
              className="preview-nav-btn"
              onClick={onNext}
              disabled={!hasNext}
              title="Newer commit"
            >
              Newer <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}