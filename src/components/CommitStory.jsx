'use client';
import { useEffect, useState } from 'react';
import { getCommitDetail } from '@/lib/github';
import { summarizeCommit } from '@/lib/groq';

export default function CommitStory({ owner, repo, sha }) {
  const [detail, setDetail]   = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sha) return;
    setLoading(true);
    setDetail(null);
    setSummary(null);

    getCommitDetail(owner, repo, sha)
      .then(async data => {
        setDetail(data);
        setLoading(false);
        // Try to get AI summary
        const s = await summarizeCommit(data);
        setSummary(s);
      })
      .catch(() => setLoading(false));
  }, [owner, repo, sha]);

  if (!sha) return null;

  if (loading) {
    return (
      <div className="p-6 border-t border-border">
        <div className="animate-pulse space-y-3">
          <div className="h-3 bg-border rounded w-3/4" />
          <div className="h-3 bg-border rounded w-1/2" />
          <div className="h-3 bg-border rounded w-2/3" />
        </div>
      </div>
    );
  }

  if (!detail) return null;

  const files    = detail.files ?? [];
  const added    = files.filter(f => f.status === 'added');
  const modified = files.filter(f => f.status === 'modified');
  const removed  = files.filter(f => f.status === 'removed');

  return (
    <div className="border-t border-border bg-surface">

      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-text mb-1">
          Commit Story
        </h2>
        <p className="text-xs text-muted">
          What changed in this commit
        </p>
      </div>

      <div className="px-6 py-4 space-y-4">

        {/* AI Summary */}
        {summary && (
          <div className="rounded-lg border border-border
                           bg-[var(--color-accent-subtle)]
                           border-[var(--color-accent-border)]
                           px-4 py-3">
            <p className="text-xs font-semibold text-accent
                           uppercase tracking-wider mb-1">
              AI Summary
            </p>
            <p className="text-sm text-text leading-relaxed">
              {summary}
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4">
          <span className="text-[12px] text-muted">
            {files.length} file{files.length !== 1 ? 's' : ''}
            {' '}changed
          </span>
          {detail.stats && (
            <>
              <span className="text-[12px] text-green-600
                                font-mono">
                +{detail.stats.additions}
              </span>
              <span className="text-[12px] text-red-500
                                font-mono">
                -{detail.stats.deletions}
              </span>
            </>
          )}
        </div>

        {/* File groups */}
        {added.length > 0 && (
          <FileGroup
            label="Added"
            files={added}
            color="text-green-600"
            dot="●" />
        )}
        {modified.length > 0 && (
          <FileGroup
            label="Modified"
            files={modified}
            color="text-accent"
            dot="●" />
        )}
        {removed.length > 0 && (
          <FileGroup
            label="Removed"
            files={removed}
            color="text-red-500"
            dot="●" />
        )}

      </div>
    </div>
  );
}

function FileGroup({ label, files, color, dot }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase
                     tracking-wider text-muted mb-1.5">
        {label} ({files.length})
      </p>
      <div className="space-y-1">
        {files.map(f => (
          <div key={f.filename}
               className="flex items-center gap-2
                           text-[12px]">
            <span className={`text-[8px] ${color}`}>{dot}</span>
            <span className="font-mono text-muted truncate">
              {f.filename}
            </span>
            <span className="ml-auto text-[11px] text-subtle
                              font-mono flex-shrink-0">
              +{f.additions} -{f.deletions}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}