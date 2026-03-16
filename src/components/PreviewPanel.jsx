// components/PreviewPanel.jsx
import { useState } from 'react';
import { ShareIcon, ArrowLeftIcon, ArrowRightIcon } from '@primer/octicons-react';
import { formatDate, getShortSha } from '../utils/url';
import './PreviewPanel.css';

// For local development, run `cd worker && npx wrangler dev` and use this URL:
const PROXY = 'http://localhost:8787';
// For production, replace with your deployed Worker URL:
// const PROXY = 'https://gitreplay-preview.YOUR-SUBDOMAIN.workers.dev';

export default function PreviewPanel({
  loading,
  error,
  previewType,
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
    ? `${PROXY}/${owner}/${repo}/${currentSha}/index.html`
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
        {!currentSha && !loading && !error && (
          <div className="preview-empty">
            <ArrowLeftIcon size={48} className="preview-empty-icon" />
            <div className="preview-empty-text">Select a commit to preview</div>
            <div className="preview-empty-subtext">← Choose from the commit history</div>
          </div>
        )}

        {loading && (
          <div className="preview-loading">
            <div className="preview-loading-spinner"></div>
            <div className="preview-loading-text">Loading and rendering assets...</div>
          </div>
        )}

        {error && !loading && (
          <div className="preview-error">
            <div className="preview-error-title">Error loading preview</div>
            <div className="preview-error-message">{error}</div>
          </div>
        )}

        {previewType === 'framework' && !loading && !error && (
          <div className="preview-error">
            <div className="preview-error-title">Unsupported Framework</div>
            <div className="preview-error-message">This looks like a framework repository. GitReplay currently only supports static HTML/CSS/JS repositories without build steps.</div>
          </div>
        )}

        {previewType === 'no-html' && !loading && !error && (
          <div className="preview-error">
            <div className="preview-error-title">No index.html Found</div>
            <div className="preview-error-message">This commit does not contain an index.html file to render.</div>
          </div>
        )}

        {previewUrl && previewType === 'static' && !loading && !error && (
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
            <span className="preview-bar-sha">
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
