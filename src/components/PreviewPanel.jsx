// components/PreviewPanel.jsx
import { useState } from 'react';
import { ShareIcon, ArrowLeftIcon, ArrowRightIcon } from '@primer/octicons-react';
import { formatDate, getShortSha } from '../utils/url';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import './PreviewPanel.css';

const PROXY = 'https://gitreplay-preview.YOUR-SUBDOMAIN.workers.dev';

export default function PreviewPanel({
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
  const [shareText, setShareText] = useState('Share');

  const previewUrl = currentSha
    ? ${PROXY}////index.html
    : null;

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

        {previewUrl && (
          <iframe
            key={previewUrl}
            src={previewUrl}
            className="preview-iframe"
            title="Website preview"
          />
        )}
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
