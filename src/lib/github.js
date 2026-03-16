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