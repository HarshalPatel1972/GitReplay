// utils/github.js

const BASE = 'https://api.github.com';

function getHeaders() {
  const token = localStorage.getItem('gr_github_token');
  return {
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
}

async function apiFetch(url) {
  const response = await fetch(url, { headers: getHeaders() });

  // Check rate limit
  const remaining = response.headers.get('X-RateLimit-Remaining');
  if (remaining !== null) {
    window._rateLimitRemaining = parseInt(remaining);
  }

  if (response.status === 404) {
    throw new Error(
      'Repository not found. Check the URL or add a GitHub token for private repos.'
    );
  }

  if (response.status === 403) {
    const reset = response.headers.get('X-RateLimit-Reset');
    const resetTime = reset
      ? new Date(parseInt(reset) * 1000).toLocaleTimeString()
      : 'soon';
    throw new Error(
      `Rate limit reached. Add a GitHub token to continue. Resets at ${resetTime}.`
    );
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Get repo info
export async function getRepoInfo(owner, repo) {
  return apiFetch(`${BASE}/repos/${owner}/${repo}`);
}

// Get all commits (paginated)
export async function getCommits(owner, repo) {
  let page = 1;
  let allCommits = [];
  let hasMore = true;

  while (hasMore && page <= 10) {
    const commits = await apiFetch(
      `${BASE}/repos/${owner}/${repo}/commits?per_page=100&page=${page}`
    );
    allCommits = [...allCommits, ...commits];
    hasMore = commits.length === 100;
    page++;
  }

  return allCommits;
}

// Get file tree at a specific commit SHA
export async function getFileTree(owner, repo, sha) {
  return apiFetch(
    `${BASE}/repos/${owner}/${repo}/git/trees/${sha}?recursive=1`
  );
}

// Get raw file content
export async function getRawFile(owner, repo, sha, path) {
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${sha}/${path}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not fetch file: ${path}`);
  }

  return response.text();
}