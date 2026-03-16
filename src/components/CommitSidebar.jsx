'use client';
import CommitCard from './CommitCard';

export default function CommitSidebar({
  commits,
  selectedSha,
  onSelect,
  loading,
  totalCount,
  onLoadMore,
  hasMore,
}) {

  // Skeleton cards for loading state
  if (loading && commits.length === 0) {
    return (
      <aside className="w-[260px] flex-shrink-0 flex flex-col
                          bg-surface border-r border-border
                          overflow-hidden h-full">
        <div className="h-10 px-4 flex items-center
                         justify-between border-b border-border
                         flex-shrink-0">
          <span className="text-[11px] font-semibold uppercase
                            tracking-wider text-muted">
            Commits
          </span>
        </div>
        <div className="flex-1 overflow-y-auto">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}
                 className="px-4 py-3 border-b border-border
                              animate-pulse">
              <div className="h-3 bg-border rounded mb-2
                               w-3/4" />
              <div className="h-2.5 bg-border rounded mb-1.5
                               w-1/2" />
              <div className="h-2 bg-border rounded w-1/4" />
            </div>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-[260px] flex-shrink-0 flex flex-col
                        bg-surface border-r border-border
                        overflow-hidden h-full">

      {/* Header */}
      <div className="h-10 px-4 flex items-center
                       justify-between border-b border-border
                       flex-shrink-0 bg-surface">
        <span className="text-[11px] font-semibold uppercase
                          tracking-wider text-muted">
          Commits
        </span>
        {totalCount > 0 && (
          <span className="text-[11px] text-muted
                            bg-bg border border-border
                            rounded-full px-2 leading-5">
            {totalCount}
          </span>
        )}
      </div>

      {/* Commit list */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        {commits.map(commit => (
          <CommitCard
            key={commit.sha}
            commit={commit}
            isActive={commit.sha === selectedSha}
            onClick={() => onSelect(commit.sha)}
          />
        ))}

        {/* Load more */}
        {hasMore && (
          <button
            onClick={onLoadMore}
            className="w-full h-9 text-[13px] text-accent
                        border-t border-border bg-transparent
                        hover:bg-[var(--color-accent-subtle)]
                        transition-colors duration-120">
            Load more commits
          </button>
        )}
      </div>

    </aside>
  );
}