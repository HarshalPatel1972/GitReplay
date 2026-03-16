import { useEffect, useRef } from 'react';
import { GitCommitIcon } from '@primer/octicons-react';
import CommitCard from './CommitCard';
import './CommitSidebar.css';

export default function CommitSidebar({
  commits,
  selectedSha,
  onSelectCommit,
  loading
}) {
  const activeRef = useRef(null);

  // Auto-scroll to active commit on mount
  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'auto', block: 'center' });
    }
  }, [loading]); // Only run once when loaded

  return (
    <aside className="sidebar-container">
      <div className="sidebar-header">
        <GitCommitIcon size={16} />
        <span>Commits</span>
        <span className="sidebar-count">{commits.length}</span>
      </div>
      <div className="sidebar-list">
        {loading ? (
          <div className="sidebar-message">Loading commits...</div>
        ) : commits.length === 0 ? (
          <div className="sidebar-message">No commits found</div>
        ) : (
          commits.map((commit) => {
            const isActive = commit.sha === selectedSha;
            return (
              <div 
                key={commit.sha} 
                ref={isActive ? activeRef : null}
              >
                <CommitCard
                  commit={commit}
                  isActive={isActive}
                  onClick={() => onSelectCommit(commit.sha)}
                />
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}