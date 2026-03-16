// components/CommitCard.jsx
import { GitCommitIcon } from '@primer/octicons-react';
import { formatDate, getShortSha } from '../utils/url';
import './CommitCard.css';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default function CommitCard({ commit, isActive, onClick }) {
  const message = commit.commit.message.split('\n')[0]; // first line only
  
  // React auto-escapes string content so we don't need manual escapeHtml
  const author = commit.commit.author.name;
  const date = formatDate(commit.commit.author.date);
  const sha = getShortSha(commit.sha);

  return (
    <div
      className={`commit-card ${isActive ? 'commit-card--active' : ''}`}        
      onClick={onClick}
    >
      <div className="commit-card-message">{message}</div>
      <div className="commit-card-meta">
        <span className="commit-card-author">{author}</span>
        <span className="commit-card-dot">·</span>
        <span className="commit-card-date">{date}</span>
      </div>
      <div className="commit-card-sha">
        <GitCommitIcon size={14} /> {sha}
      </div>
    </div>
  );
}