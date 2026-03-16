import { formatDate, getShortSha } from '../utils/url';
import './CommitCard.css';

export default function CommitCard({ commit, isActive, onClick }) {
  const message = commit.commit.message.split('\n')[0];
  const author = commit.commit.author.name;
  const date = formatDate(commit.commit.author.date);
  const sha = getShortSha(commit.sha);

  return (
    <button 
      className={`commit-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="commit-card-msg">{message}</div>
      <div className="commit-card-meta">
        <span className="commit-card-author">{author}</span>
        <span>·</span>
        <span>{date}</span>
      </div>
      <div className="commit-card-sha">{sha}</div>
    </button>
  );
}