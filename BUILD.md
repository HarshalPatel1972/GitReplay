# 🎬 GitReplay — Fresh Build Prompt
# Every version of your website. One click away.

---

## Read This Completely Before Writing A Single Line

This is a fresh start. Delete everything in the current repo except the
Cloudflare Worker folder. We are rebuilding GitReplay from scratch using
Next.js 14 with the App Router.

The previous build failed because the agent made assumptions.
This prompt leaves nothing to assumption.
Every component, every style, every state is defined precisely.
Build exactly this. Nothing more. Nothing less.

---

## 📌 Project Identity

**Name:** GitReplay
**Tagline:** Every version of your website. One click away.
**Stack:** Next.js 14 (App Router) + Tailwind CSS
**Repo:** https://github.com/HarshalPatel1972/GitReplay.git
**Deploy:** Vercel (frontend) + Cloudflare Worker (proxy)

---

## 🎨 Design System — The Foundation

GitReplay has its own warm, human identity.
Not GitHub's cold dark aesthetic. Not a generic dark tool.
Warm. Editorial. Like something made with care.

### Color Palette — Use These Exact Values

```css
/* Light Mode */
--color-bg:          #F4F3EE;  /* Pampas — page background */
--color-surface:     #FFFFFF;  /* White — cards, panels */
--color-border:      #EAE8E1;  /* Sand — dividers, borders */
--color-text:        #3D3B35;  /* Dark — primary text */
--color-text-muted:  #8E8B82;  /* Muted — secondary text */
--color-text-subtle: #B1ADA1;  /* Cloudy — placeholder, disabled */
--color-accent:      #C15F3C;  /* Crail — primary accent */
--color-accent-hover:#A84F30;  /* Crail darker — hover state */
--color-accent-subtle:rgba(193,95,60,0.08); /* very faint tint */
--color-accent-border:rgba(193,95,60,0.3);  /* accent border */

/* Dark Mode */
--color-bg:          #1C1A17;  /* warm near-black */
--color-surface:     #242220;  /* warm dark surface */
--color-border:      #35322D;  /* warm dark border */
--color-text:        #E8E4DC;  /* warm white */
--color-text-muted:  #8E8B82;  /* same muted */
--color-text-subtle: #5A5750;  /* subtle in dark */
--color-accent:      #C15F3C;  /* Crail stays same */
--color-accent-hover:#D4704D;  /* lighter in dark */
--color-accent-subtle:rgba(193,95,60,0.12);
--color-accent-border:rgba(193,95,60,0.4);
```

### Typography

```
Font: system font stack only
-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans",
Helvetica, Arial, sans-serif

Monospace: ui-monospace, SFMono-Regular, "SF Mono",
           Menlo, Consolas, "Liberation Mono", monospace
```

### Tailwind Config

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      'var(--color-bg)',
        surface: 'var(--color-surface)',
        border:  'var(--color-border)',
        text:    'var(--color-text)',
        muted:   'var(--color-text-muted)',
        subtle:  'var(--color-text-subtle)',
        accent:  'var(--color-accent)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"',
               '"Noto Sans"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', '"SF Mono"',
               'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      transitionDuration: {
        DEFAULT: '120ms',
      },
    },
  },
};
```

### globals.css

```css
:root {
  --color-bg:           #F4F3EE;
  --color-surface:      #FFFFFF;
  --color-border:       #EAE8E1;
  --color-text:         #3D3B35;
  --color-text-muted:   #8E8B82;
  --color-text-subtle:  #B1ADA1;
  --color-accent:       #C15F3C;
  --color-accent-hover: #A84F30;
  --color-accent-subtle:rgba(193,95,60,0.08);
  --color-accent-border:rgba(193,95,60,0.3);
}

.dark {
  --color-bg:           #1C1A17;
  --color-surface:      #242220;
  --color-border:       #35322D;
  --color-text:         #E8E4DC;
  --color-text-muted:   #8E8B82;
  --color-text-subtle:  #5A5750;
  --color-accent:       #C15F3C;
  --color-accent-hover: #D4704D;
  --color-accent-subtle:rgba(193,95,60,0.12);
  --color-accent-border:rgba(193,95,60,0.4);
}

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * { box-sizing: border-box; margin: 0; padding: 0; }

  html { height: 100%; }

  body {
    height: 100%;
    background: var(--color-bg);
    color: var(--color-text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
                 "Noto Sans", Helvetica, Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-subtle);
  }
}
```

**Commit:**
```
feat: next.js project setup with tailwind and warm design system
```

---

## 🗂️ Project File Structure

```
src/
├── app/
│   ├── layout.jsx          ← root layout with theme provider
│   ├── page.jsx            ← landing page
│   ├── globals.css
│   └── [owner]/
│       └── [repo]/
│           ├── page.jsx    ← repo view (latest commit)
│           └── commit/
│               └── [sha]/
│                   └── page.jsx  ← specific commit view
├── components/
│   ├── Header.jsx
│   ├── ThemeToggle.jsx
│   ├── RepoInput.jsx
│   ├── CommitSidebar.jsx
│   ├── CommitCard.jsx
│   ├── PreviewPanel.jsx
│   ├── CommitStory.jsx     ← for framework repos
│   ├── DiffViewer.jsx      ← syntax highlighted diff
│   ├── LoadingState.jsx
│   ├── ErrorState.jsx
│   └── TokenModal.jsx
├── lib/
│   ├── github.js           ← all GitHub API calls
│   ├── cache.js            ← in-memory cache
│   ├── url.js              ← URL parsing utilities
│   ├── detect.js           ← repo type detection
│   └── groq.js             ← AI summary via Groq
└── hooks/
    ├── useTheme.js
    └── useCommits.js
```

---

## 🏠 Page 1 — Landing Page (`app/page.jsx`)

### What It Looks Like

```
┌──────────────────────────────────────────────────────┐
│  GitReplay                                    [🌙]   │  ← header
├──────────────────────────────────────────────────────┤
│                                                      │
│                                                      │
│              GitReplay                               │
│                                                      │
│    Every version of your website.                    │
│    One click away.                                   │
│                                                      │
│    ┌─────────────────────────────────────────┐       │
│    │  github.com/username/repo          [→]  │       │
│    └─────────────────────────────────────────┘       │
│                                                      │
│    Try it with:  [FirstDevelopment]  [Glance]        │
│                                                      │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### Exact Implementation

```jsx
// app/page.jsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { parseGitHubUrl } from '@/lib/url';

export default function Landing() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseGitHubUrl(input);
    if (!parsed) {
      setError('Please enter a valid GitHub repo URL');
      return;
    }
    router.push(`/${parsed.owner}/${parsed.repo}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <main className="flex-1 flex flex-col items-center
                        justify-center px-6 gap-4">

        {/* Title */}
        <h1 className="text-4xl font-semibold text-text
                        tracking-tight">
          GitReplay
        </h1>

        {/* Subtitle */}
        <p className="text-base text-muted text-center
                       leading-relaxed">
          Every version of your website.<br />
          One click away.
        </p>

        {/* Input form */}
        <form onSubmit={handleSubmit}
              className="w-full max-w-md mt-2">
          <div className={`flex rounded-lg border
                          bg-surface overflow-hidden
                          transition-all duration-120
                          focus-within:border-accent
                          focus-within:ring-2
                          focus-within:ring-[var(--color-accent-border)]
                          ${error ? 'border-red-400'
                                  : 'border-border'}`}>
            <input
              type="text"
              value={input}
              onChange={e => { setInput(e.target.value);
                               setError(''); }}
              placeholder="github.com/username/repo"
              autoFocus
              className="flex-1 px-4 h-10 bg-transparent
                          text-sm text-text outline-none
                          placeholder:text-subtle"
            />
            <button
              type="submit"
              className="w-10 h-10 flex items-center
                          justify-center bg-accent
                          hover:bg-accent-hover text-white
                          transition-colors duration-120
                          border-l border-border flex-shrink-0">
              →
            </button>
          </div>
          {error && (
            <p className="mt-2 text-xs text-red-500 pl-1">
              {error}
            </p>
          )}
        </form>

        {/* Example repos */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-subtle">
            Try it with:
          </span>
          {[
            { owner: 'HarshalPatel1972',
              repo: 'FirstDevelopment' },
            { owner: 'HarshalPatel1972',
              repo: 'Glance' },
          ].map(({ owner, repo }) => (
            <button
              key={repo}
              onClick={() => router.push(`/${owner}/${repo}`)}
              className="text-xs px-3 py-1 rounded-full
                          border border-border bg-surface
                          text-muted hover:text-text
                          hover:border-accent
                          hover:bg-[var(--color-accent-subtle)]
                          transition-all duration-120">
              {repo}
            </button>
          ))}
        </div>

      </main>
    </div>
  );
}
```

**Commit:**
```
feat: landing page with repo input and example repos
```

---

## 🔧 Utilities — Build Before Any Components

### lib/url.js

```javascript
export function parseGitHubUrl(input) {
  if (!input?.trim()) return null;
  let str = input.trim()
    .replace(/\.git$/, '')
    .replace(/^https?:\/\//, '')
    .replace(/^github\.com\//, '');
  const parts = str.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  return { owner: parts[0], repo: parts[1] };
}

export function getShortSha(sha) {
  return sha?.substring(0, 7) ?? '';
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  const weeks = Math.floor(days / 7);
  const months= Math.floor(days / 30);
  if (mins  <  60) return `${mins}m ago`;
  if (hours <  24) return `${hours}h ago`;
  if (days  <   7) return `${days}d ago`;
  if (weeks <   4) return `${weeks}w ago`;
  if (months < 12) return `${months}mo ago`;
  return date.toLocaleDateString();
}

export function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
```

### lib/cache.js

```javascript
const cache = new Map();
export const get  = key => cache.get(key) ?? null;
export const set  = (key, val) => cache.set(key, val);
export const clear = () => cache.clear();
```

### lib/github.js

```javascript
const BASE = 'https://api.github.com';

function headers() {
  const token = typeof window !== 'undefined'
    ? localStorage.getItem('gr_token')
    : null;
  return {
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function apiFetch(url) {
  const res = await fetch(url, { headers: headers() });

  if (res.status === 404) throw new Error(
    'Repository not found. Check the URL or add a token for private repos.'
  );
  if (res.status === 403) {
    const reset = res.headers.get('X-RateLimit-Reset');
    const time  = reset
      ? new Date(parseInt(reset) * 1000).toLocaleTimeString()
      : 'soon';
    throw new Error(
      `Rate limit reached. Add a GitHub token. Resets at ${time}.`
    );
  }
  if (!res.ok) throw new Error(
    `GitHub API error: ${res.status}`
  );

  return res.json();
}

export async function getRepoInfo(owner, repo) {
  return apiFetch(`${BASE}/repos/${owner}/${repo}`);
}

export async function getCommits(owner, repo, page = 1) {
  return apiFetch(
    `${BASE}/repos/${owner}/${repo}/commits` +
    `?per_page=30&page=${page}`
  );
}

export async function getCommitDetail(owner, repo, sha) {
  return apiFetch(
    `${BASE}/repos/${owner}/${repo}/commits/${sha}`
  );
}

export async function getFileTree(owner, repo, sha) {
  return apiFetch(
    `${BASE}/repos/${owner}/${repo}/git/trees/${sha}` +
    `?recursive=1`
  );
}

export async function checkFile(owner, repo, sha, path) {
  try {
    const res = await fetch(
      `https://raw.githubusercontent.com/` +
      `${owner}/${repo}/${sha}/${path}`
    );
    return res.ok;
  } catch { return false; }
}
```

### lib/detect.js

```javascript
import { checkFile } from './github';

export async function detectRepoType(owner, repo, sha) {
  const [hasIndex, hasPkg, hasVite, hasNext] =
    await Promise.all([
      checkFile(owner, repo, sha, 'index.html'),
      checkFile(owner, repo, sha, 'package.json'),
      checkFile(owner, repo, sha, 'vite.config.js')
        .then(r => r || checkFile(owner, repo, sha,
                                  'vite.config.ts')),
      checkFile(owner, repo, sha, 'next.config.js')
        .then(r => r || checkFile(owner, repo, sha,
                                  'next.config.mjs')),
    ]);

  if (hasNext)               return 'nextjs';
  if (hasVite && !hasIndex)  return 'vite';
  if (hasPkg  && !hasIndex)  return 'framework';
  if (hasIndex)              return 'static';
  return 'unknown';
}

export function getRepoTypeMessage(type) {
  const messages = {
    nextjs: {
      title: 'Next.js repository',
      body:  'This repo uses Next.js and needs a build step. ' +
             'GitReplay shows you the commit story instead — ' +
             'what changed, what files were touched, and a ' +
             'plain English summary of each commit.',
    },
    vite: {
      title: 'Vite/React repository',
      body:  'This repo uses Vite and needs a build step. ' +
             'GitReplay shows you the commit story instead.',
    },
    framework: {
      title: 'Framework repository',
      body:  'This repo uses a JavaScript framework and needs ' +
             'a build step. GitReplay shows you the commit ' +
             'story instead.',
    },
    unknown: {
      title: 'No HTML files found',
      body:  'This repository does not contain an index.html ' +
             'file. GitReplay previews static HTML/CSS/JS repos.',
    },
  };
  return messages[type] ?? messages.unknown;
}
```

### lib/groq.js

```javascript
const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions';

export async function summarizeCommit(commitData) {
  const key = localStorage.getItem('gr_groq_key');
  if (!key) return null;

  const files = commitData.files ?? [];
  const fileList = files
    .slice(0, 20)
    .map(f => `${f.status}: ${f.filename} ` +
              `(+${f.additions} -${f.deletions})`)
    .join('\n');

  const prompt =
    `You are summarizing a Git commit for a developer. ` +
    `Be concise, friendly, and plain English. Max 2 sentences.\n\n` +
    `Commit message: "${commitData.commit.message}"\n\n` +
    `Files changed:\n${fileList}\n\n` +
    `Write a plain English summary of what this commit does:`;

  try {
    const res = await fetch(GROQ_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100,
        temperature: 0.3,
      }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() ?? null;
  } catch {
    return null;
  }
}
```

**Commit:**
```
feat: github api, cache, url parser, repo detector, groq summary utils
```

---

## 🧩 Components

### Header.jsx

```jsx
'use client';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header({ owner, repo }) {
  return (
    <header className="h-12 flex items-center px-4 gap-3
                        bg-surface border-b border-border
                        flex-shrink-0">

      {/* Logo */}
      <Link href="/"
            className="flex items-center gap-2
                        no-underline group">
        <span className="text-accent text-base font-semibold
                          group-hover:text-accent-hover
                          transition-colors duration-120">
          GitReplay
        </span>
      </Link>

      {/* Repo info — only when viewing a repo */}
      {owner && repo && (
        <>
          <span className="text-subtle text-sm">/</span>
          <span className="text-sm text-muted">
            <span className="text-subtle">{owner}</span>
            <span className="text-subtle mx-1">/</span>
            <span className="text-text font-medium">{repo}</span>
          </span>
        </>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <ThemeToggle />
    </header>
  );
}
```

### ThemeToggle.jsx

```jsx
'use client';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('gr_theme');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('gr_theme', next ? 'dark' : 'light');
  }

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 flex items-center justify-center
                  rounded-md border border-border
                  bg-transparent text-muted
                  hover:bg-[var(--color-accent-subtle)]
                  hover:text-accent hover:border-accent
                  transition-all duration-120"
      title={dark ? 'Switch to light mode'
                   : 'Switch to dark mode'}>
      {dark ? '☀' : '☽'}
    </button>
  );
}
```

### CommitCard.jsx

```jsx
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
```

### CommitSidebar.jsx

```jsx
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
```

### PreviewPanel.jsx

```jsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { getRepoTypeMessage } from '@/lib/detect';
import { getShortSha, formatDate } from '@/lib/url';

const PROXY = process.env.NEXT_PUBLIC_PROXY_URL ??
  'https://gitreplay-preview.workers.dev';

export default function PreviewPanel({
  owner,
  repo,
  sha,
  repoType,
  commit,
  onOlder,
  onNewer,
  hasOlder,
  hasNewer,
  loading,
  error,
}) {
  const iframeRef = useRef(null);
  const previewUrl = sha && repoType === 'static'
    ? `${PROXY}/${owner}/${repo}/${sha}/index.html`
    : null;

  // Force iframe reload when URL changes
  useEffect(() => {
    if (iframeRef.current && previewUrl) {
      iframeRef.current.src = previewUrl;
    }
  }, [previewUrl]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden
                     bg-bg min-w-0">

      {/* Preview area */}
      <div className="flex-1 relative overflow-hidden">

        {/* Empty state */}
        {!sha && !loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-3
                           bg-bg">
            <svg width="32" height="32" viewBox="0 0 16 16"
                 className="text-subtle fill-current">
              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75
                        0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5
                        a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714
                        1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1
                        2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486
                        2.486 0 0 1 4.5 9h8V1.5Z"/>
            </svg>
            <p className="text-sm text-muted">
              Select a commit to preview
            </p>
            <p className="text-xs text-subtle">
              ← Choose from the history on the left
            </p>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-3
                           bg-bg z-10">
            <div className="w-5 h-5 rounded-full border-2
                             border-border border-t-accent
                             animate-spin" />
            <p className="text-sm text-muted">
              Loading preview...
            </p>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-2
                           bg-bg z-10 p-10 text-center">
            <p className="text-sm font-semibold text-text">
              {error.title ?? 'Something went wrong'}
            </p>
            <p className="text-sm text-muted max-w-sm
                           leading-relaxed">
              {error.body ?? error}
            </p>
          </div>
        )}

        {/* Framework repo — no preview available */}
        {sha && !loading && !error &&
         repoType && repoType !== 'static' && (
          <div className="absolute inset-0 flex flex-col
                           items-center justify-center gap-2
                           bg-bg z-10 p-10 text-center">
            <div className="w-8 h-8 rounded-full
                             bg-[var(--color-accent-subtle)]
                             flex items-center justify-center
                             text-accent text-base mb-1">
              ⚡
            </div>
            <p className="text-sm font-semibold text-text">
              {getRepoTypeMessage(repoType).title}
            </p>
            <p className="text-sm text-muted max-w-sm
                           leading-relaxed">
              {getRepoTypeMessage(repoType).body}
            </p>
            <p className="text-xs text-subtle mt-2">
              See the Commit Story below ↓
            </p>
          </div>
        )}

        {/* The actual iframe */}
        {previewUrl && (
          <iframe
            ref={iframeRef}
            key={previewUrl}
            src={previewUrl}
            title="Website preview"
            className="w-full h-full border-none block
                        bg-white"
          />
        )}

      </div>

      {/* Bottom navigation bar */}
      {sha && commit && (
        <div className="h-10 flex items-center px-3 gap-2
                          bg-surface border-t border-border
                          flex-shrink-0">

          {/* Older */}
          <NavButton
            onClick={onOlder}
            disabled={!hasOlder}>
            ← Older
          </NavButton>

          {/* Center info */}
          <div className="flex-1 flex flex-col items-center
                           overflow-hidden">
            <p className="text-[12px] font-medium text-text
                           truncate w-full text-center">
              {commit.commit.message.split('\n')[0]}
            </p>
            <p className="font-mono text-[11px] text-muted">
              {getShortSha(commit.sha)} ·{' '}
              {formatDate(commit.commit.author.date)}
            </p>
          </div>

          {/* Share */}
          <ShareButton sha={sha} />

          {/* Newer */}
          <NavButton
            onClick={onNewer}
            disabled={!hasNewer}>
            Newer →
          </NavButton>

        </div>
      )}

    </div>
  );
}

function NavButton({ onClick, disabled, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="h-7 px-3 text-[12px] font-medium
                  rounded-md border border-border
                  bg-bg text-text
                  hover:bg-[var(--color-accent-subtle)]
                  hover:border-accent hover:text-accent
                  disabled:opacity-40 disabled:cursor-not-allowed
                  transition-all duration-120 flex-shrink-0">
      {children}
    </button>
  );
}

function ShareButton({ sha }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      onClick={handleShare}
      className={`h-7 px-3 text-[12px] font-medium
                   rounded-md border transition-all duration-120
                   flex-shrink-0
                   ${copied
                     ? 'border-green-500 text-green-600 bg-green-50'
                     : 'border-border bg-bg text-muted ' +
                       'hover:border-accent hover:text-accent ' +
                       'hover:bg-[var(--color-accent-subtle)]'
                   }`}>
      {copied ? '✓ Copied' : '↗ Share'}
    </button>
  );
}
```

### CommitStory.jsx

This component shows for framework repos. It shows what changed in the commit in a beautiful human way.

```jsx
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
```

**Commit:**
```
feat: header, theme toggle, commit card, commit sidebar components
feat: preview panel with all states — empty, loading, error, iframe
feat: commit story component with AI summary and file changes
```

---

## 📄 Page 2 — Repo View

```
src/app/[owner]/[repo]/page.jsx
src/app/[owner]/[repo]/commit/[sha]/page.jsx
```

Both pages use the same `RepoView` component. The difference is just which SHA is initially selected.

```jsx
// components/RepoView.jsx
'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Header from './Header';
import CommitSidebar from './CommitSidebar';
import PreviewPanel from './PreviewPanel';
import CommitStory from './CommitStory';
import { getCommits, getRepoInfo } from '@/lib/github';
import { detectRepoType, getRepoTypeMessage } from '@/lib/detect';
import * as cache from '@/lib/cache';

export default function RepoView({ initialSha }) {
  const { owner, repo } = useParams();
  const router = useRouter();

  const [commits,     setCommits]     = useState([]);
  const [selectedSha, setSelectedSha] = useState(
    initialSha ?? null
  );
  const [repoType,    setRepoType]    = useState(null);
  const [repoInfo,    setRepoInfo]    = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error,       setError]       = useState(null);
  const [page,        setPage]        = useState(1);
  const [hasMore,     setHasMore]     = useState(true);

  // Load commits on mount
  useEffect(() => {
    loadInitial();
  }, [owner, repo]);

  // Detect repo type when SHA changes
  useEffect(() => {
    if (!selectedSha) return;
    setPreviewLoading(true);
    detectRepoType(owner, repo, selectedSha)
      .then(type => {
        setRepoType(type);
        setPreviewLoading(false);
      })
      .catch(() => setPreviewLoading(false));

    // Update URL
    router.replace(
      `/${owner}/${repo}/commit/${selectedSha}`,
      { scroll: false }
    );
  }, [selectedSha]);

  async function loadInitial() {
    setLoading(true);
    setError(null);

    try {
      const cacheKey = `commits:${owner}/${repo}:1`;
      let data = cache.get(cacheKey);

      if (!data) {
        const [info, commits] = await Promise.all([
          getRepoInfo(owner, repo),
          getCommits(owner, repo, 1),
        ]);
        data = { info, commits };
        cache.set(cacheKey, data);
      }

      setRepoInfo(data.info);
      setCommits(data.commits);
      setHasMore(data.commits.length === 30);

      // Select first commit if none specified
      if (!selectedSha && data.commits.length > 0) {
        setSelectedSha(data.commits[0].sha);
      }
    } catch (err) {
      setError({ title: 'Could not load repository',
                 body: err.message });
    } finally {
      setLoading(false);
    }
  }

  async function loadMore() {
    const next = page + 1;
    const cacheKey = `commits:${owner}/${repo}:${next}`;
    let data = cache.get(cacheKey);

    if (!data) {
      data = await getCommits(owner, repo, next);
      cache.set(cacheKey, data);
    }

    setCommits(prev => [...prev, ...data]);
    setHasMore(data.length === 30);
    setPage(next);
  }

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')
        navigate(-1);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
        navigate(1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commits, selectedSha]);

  function navigate(dir) {
    const idx = commits.findIndex(c => c.sha === selectedSha);
    const next = idx + dir;
    if (next >= 0 && next < commits.length) {
      setSelectedSha(commits[next].sha);
    }
  }

  const currentIndex  = commits.findIndex(
    c => c.sha === selectedSha
  );
  const currentCommit = commits[currentIndex];
  const isFramework   = repoType && repoType !== 'static';

  return (
    <div className="h-screen flex flex-col overflow-hidden
                     bg-bg">

      <Header owner={owner} repo={repo} />

      {/* Main body */}
      <div className="flex-1 flex overflow-hidden min-h-0">

        {/* Left: Commit sidebar */}
        <CommitSidebar
          commits={commits}
          selectedSha={selectedSha}
          onSelect={setSelectedSha}
          loading={loading}
          totalCount={repoInfo?.size ?? commits.length}
          onLoadMore={loadMore}
          hasMore={hasMore}
        />

        {/* Right: Preview + Story */}
        <div className="flex-1 flex flex-col overflow-hidden
                         min-w-0">

          {/* Preview panel — always shown */}
          <PreviewPanel
            owner={owner}
            repo={repo}
            sha={selectedSha}
            repoType={repoType}
            commit={currentCommit}
            onOlder={() => navigate(1)}
            onNewer={() => navigate(-1)}
            hasOlder={currentIndex < commits.length - 1}
            hasNewer={currentIndex > 0}
            loading={previewLoading}
            error={error}
          />

          {/* Commit Story — shown for framework repos */}
          {isFramework && selectedSha && (
            <div className="flex-shrink-0 max-h-72
                             overflow-y-auto">
              <CommitStory
                owner={owner}
                repo={repo}
                sha={selectedSha}
              />
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
```

**Commit:**
```
feat: repo view with sidebar, preview, commit story wired together
feat: keyboard navigation and URL updates on commit change
```

---

## 🌐 Next.js App Router Pages

```jsx
// app/[owner]/[repo]/page.jsx
import RepoView from '@/components/RepoView';
export default function RepoPage() {
  return <RepoView initialSha={null} />;
}

// app/[owner]/[repo]/commit/[sha]/page.jsx
import RepoView from '@/components/RepoView';
export default function CommitPage({ params }) {
  return <RepoView initialSha={params.sha} />;
}

// app/layout.jsx
import './globals.css';
export const metadata = {
  title: 'GitReplay — Every version of your website',
  description:
    'Browse your GitHub repository commit history and ' +
    'preview your website at any version. One click away.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

**Commit:**
```
feat: next.js app router pages for landing, repo, and commit views
```

---

## ⚙️ Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_PROXY_URL=https://gitreplay-preview.workers.dev
```

Create `.env.example`:
```
NEXT_PUBLIC_PROXY_URL=https://your-worker.workers.dev
```

**Commit:**
```
feat: environment variables for proxy URL
```

---

## 🔀 Complete Git Commit Order

```
feat: next.js project setup with tailwind and warm design system
feat: github api, cache, url parser, repo detector, groq utils
feat: header, theme toggle, commit card, commit sidebar
feat: preview panel with all states
feat: commit story with AI summary and file changes
feat: repo view — all components wired together
feat: keyboard navigation and URL updates
feat: next.js app router pages
feat: environment variables for proxy URL
docs: readme with setup, deploy, and usage guide
```

> One commit per feature. Push after every commit. No exceptions.

---

## 🚫 Agent Rules — Non-Negotiable

1. Read this entire prompt before writing a single line
2. Build in the exact order listed — utilities before components, components before pages
3. Use ONLY the color variables defined — zero hardcoded hex values in JSX
4. The iframe ONLY uses `src` pointing to the Cloudflare Worker — never srcdoc
5. The active commit card MUST show the left border in accent color
6. Every state must be handled — empty, loading, error, framework, static
7. Test with HarshalPatel1972/FirstDevelopment (static) and HarshalPatel1972/Glance (no index.html)
8. One commit per feature — push after every single one
9. Do not install any library not listed in this prompt
10. Tailwind classes only for styling — no inline styles, no separate CSS files

---

*GitReplay — Every version of your website. One click away.*
*Built warm. Built clean. Built to last.*