// components/CommitSidebar.jsx
import CommitCard from './CommitCard';
import LoadingState from './LoadingState';
import './CommitSidebar.css';

export default function CommitSidebar({
  commits,
  selectedSha,
  onSelectCommit,
  loading
}) {
  return (
    <aside className="commit-sidebar">

      <div className="commit-sidebar-header">
        <span className="commit-sidebar-title">Commits</span>
        <span className="commit-sidebar-count">{commits.length}</span>
      </div>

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