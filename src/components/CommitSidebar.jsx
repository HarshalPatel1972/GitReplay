// components/CommitSidebar.jsx
import { useState, useEffect } from 'react';
import { ArrowUpIcon, ArrowDownIcon } from '@primer/octicons-react';
import CommitCard from './CommitCard';
import LoadingState from './LoadingState';
import './CommitSidebar.css';

export default function CommitSidebar({
  commits,
  selectedSha,
  onSelectCommit,
  loading
}) {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    const hintSeen = localStorage.getItem('gr_keyboard_hint_seen');
    if (!hintSeen && commits.length > 0 && !loading) {
      setShowHint(true);
      setTimeout(() => {
        setShowHint(false);
        localStorage.setItem('gr_keyboard_hint_seen', 'true');
      }, 5000);
    }
  }, [commits, loading]);

  return (
    <aside className="commit-sidebar">

      <div className="commit-sidebar-header">
        <span className="commit-sidebar-title">Commits</span>
        <span className="commit-sidebar-count">{commits.length}</span>
      </div>

      {showHint && (
        <div className="keyboard-hint">
          Use <ArrowUpIcon size={12} /><ArrowDownIcon size={12} /> arrow keys to browse commits
        </div>
      )}

      <div className="commit-sidebar-list">
        {loading ? (
          <LoadingState message="Loading commits..." />
        ) : commits.length === 0 ? (
          <div className="commit-sidebar-empty">No commits found</div>
        ) : (
          commits.map((commit) => (
            <CommitCard
              key={commit.sha}
              commit={commit}
              isActive={commit.sha === selectedSha}
              onClick={() => onSelectCommit(commit.sha)}
            />
          ))
        )}
      </div>

    </aside>
  );
}