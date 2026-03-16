// utils/url.js

export function parseGitHubUrl(input) {
  if (!input || !input.trim()) return null;

  let str = input.trim();

  // Remove .git suffix
  str = str.replace(/\.git$/, '');

  // Remove protocol
  str = str.replace(/^https?:\/\//, '');

  // Remove github.com/
  str = str.replace(/^github\.com\//, '');

  // Split into parts
  const parts = str.split('/').filter(Boolean);

  if (parts.length < 2) return null;

  return {
    owner: parts[0],
    repo: parts[1]
  };
}

export function getShortSha(sha) {
  return sha ? sha.substring(0, 7) : '';
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (weeks < 4) return `${weeks}w ago`;
  if (months < 12) return `${months}mo ago`;
  return date.toLocaleDateString();
}