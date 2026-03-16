import { useState } from 'react';
import { ShareIcon, ArrowLeftIcon, ArrowRightIcon } from '@primer/octicons-react';
import { formatDate, getShortSha } from '../utils/url';
import './PreviewPanel.css';

const PROXY = 'http://localhost:8787';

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

  function renderContent() {
    if (!currentSha && !loading && !error) {
      return (
        <div className="preview-message">
          <div className="preview-message-title">Select a commit</div>
          <div className="preview-message-sub">Choose a commit from the sidebar to preview its state.</div>
        </div>
      );
    }
    if (loading) {
      return (
        <div className="preview-message">
          <div className="preview-spinner" />
          <div className="preview-message-sub">Loading preview...</div>
        </div>
      );
    }
    if (error) {
      return (
        <div className="preview-message error">
          <div className="preview-message-title">Error</div>
          <div className="preview-message-sub">{error}</div>
        </div>
      );
    }
    if (previewType === 'framework') {
      return (
        <div className="preview-message error">
          <div className="preview-message-title">Compilation Required</div>
          <div className="preview-message-sub">This repository uses a framework. GitReplay currently only supports static HTML/CSS/JS repositories.</div>
        </div>
      );
    }
    if (previewType === 'no-html') {
      return (
        <div className="preview-message error">
          <div className="preview-message-title">No index.html found</div>
          <div className="preview-message-sub">This commit does not contain a static index.html entry point.</div>
        </div>
      );
    }
    if (previewUrl) {
      return (
        <iframe
          key={previewUrl}
          src={previewUrl}
          className="preview-iframe"
          title="Commit Preview"
        />
      );
    }
    return null;
  }

  return (
    <div className="preview-container">
      <div className="preview-content">
        {renderContent()}
      </div>

      {commit && (
        <div className="preview-toolbar">
          <button 
            className="toolbar-btn" 
            onClick={onPrev} 
            disabled={!hasPrev}
          >
            <ArrowLeftIcon size={14} /> Older
          </button>

          <div className="toolbar-info">
            <span className="toolbar-msg">{commit.commit.message.split('\n')[0]}</span>
            <span className="toolbar-meta">
              {getShortSha(commit.sha)} · {formatDate(commit.commit.author.date)}
            </span>
          </div>

          <div className="toolbar-actions">
            <button className="toolbar-btn" onClick={handleShare}>
              {shareText === 'Share' && <ShareIcon size={14} />} {shareText}
            </button>
            <button 
              className="toolbar-btn" 
              onClick={onNext} 
              disabled={!hasNext}
            >
              Newer <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}