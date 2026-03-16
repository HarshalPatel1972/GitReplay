import { getShortSha, formatDate, escapeHtml } from '@/lib/url';

export default function CommitCard({ commit, isActive, onClick }) {
  const message = commit.commit.message.split('\n')[0];
  const author  = commit.commit.author.name;
  const date    = formatDate(commit.commit.author.date);
  const sha     = getShortSha(commit.sha);

  return (
    <div
      onClick={onClick}
      className={`
        px-4 py-3 cursor-pointer select-none
        border-b border-border
        border-l-[3px] transition-all duration-120
        ${isActive
          ? 'border-l-accent bg-[var(--color-accent-subtle)]'
          : 'border-l-transparent hover:bg-border/40'
        }
      `}>

      {/* Commit message */}
      <p className={`
        text-[13px] leading-[1.4] truncate mb-1
        ${isActive
          ? 'text-text font-semibold'
          : 'text-text font-normal'
        }
      `}>
        {escapeHtml(message)}
      </p>

      {/* Author and date */}
      <div className="flex items-center gap-1 text-[12px]
                       text-muted mb-0.5">
        <span>{author}</span>
        <span className="text-border">·</span>
        <span>{date}</span>
      </div>

      {/* SHA */}
      <span className="font-mono text-[11px] text-subtle">
        {sha}
      </span>

    </div>
  );
}