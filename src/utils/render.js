// utils/render.js

import { getFileTree, getRawFile } from './github.js';
import { getCached, setCached } from './cache.js';

// Find the entry HTML file in the file tree
export function findEntryPoint(tree) {
  const htmlFiles = tree
    .filter(f => f.type === 'blob' &&
      (f.path.endsWith('.html') || f.path.endsWith('.htm')))
    .sort((a, b) => a.path.length - b.path.length); // shorter paths first

  if (htmlFiles.length === 0) return null;

  const priorities = ['index.html', 'index.htm', 'home.html', 'main.html'];

  for (const priority of priorities) {
    const found = htmlFiles.find(f =>
      f.path === priority || f.path.endsWith('/' + priority)
    );
    if (found) return found.path;
  }

  return htmlFiles[0].path;
}

// Detect what kind of repo this is
export function detectRepoType(tree) {
  const paths = tree.map(f => f.path);

  const hasPackageJson = paths.includes('package.json');
  const hasIndexHtml = paths.some(p =>
    p === 'index.html' || p.endsWith('/index.html')
  );
  const hasViteConfig = paths.some(p => p.includes('vite.config'));
  const hasNextConfig = paths.some(p => p.includes('next.config'));
  const hasSrcFolder = paths.some(p => p.startsWith('src/'));

  if (hasNextConfig) return { type: 'nextjs', name: 'Next.js' };
  if (hasViteConfig && hasSrcFolder && !hasIndexHtml) {
    return { type: 'framework', name: 'Vite/React' };
  }
  if (hasPackageJson && !hasIndexHtml) {
    return { type: 'framework', name: 'Node.js framework' };
  }
  if (!hasIndexHtml) return { type: 'no-html', name: null };

  return { type: 'static', name: null };
}

// Resolve all relative asset URLs in HTML
export function resolveAssets(html, owner, repo, sha) {
  const base = `https://raw.githubusercontent.com/${owner}/${repo}/${sha}`;

  // Inject base tag after <head> opening
  const baseTag = `<base href="${base}/">`;

  if (html.includes('<head>')) {
    html = html.replace('<head>', `<head>\n  ${baseTag}`);
  } else if (/<head[\s>]/i.test(html)) {
    html = html.replace(/(<head[^>]*>)/i, `$1\n  ${baseTag}`);
  } else {
    html = `<head>${baseTag}</head>\n` + html;
  }

  // Replace relative CSS href
  html = html.replace(
    /(<link[^>]+href=["'])(?!https?:\/\/|\/\/|data:|#)([^"']+)(["'])/gi,
    (_, before, path, after) => `${before}${base}/${path}${after}`
  );

  // Replace relative script src
  html = html.replace(
    /(<script[^>]+src=["'])(?!https?:\/\/|\/\/|data:)([^"']+)(["'])/gi,
    (_, before, path, after) => `${before}${base}/${path}${after}`
  );

  // Replace relative img src
  html = html.replace(
    /(<img[^>]+src=["'])(?!https?:\/\/|\/\/|data:)([^"']+)(["'])/gi,
    (_, before, path, after) => `${before}${base}/${path}${after}`
  );

  // Replace CSS background url()
  html = html.replace(
    /url\(["']?(?!https?:\/\/|\/\/|data:|#)([^"')]+)["']?\)/gi,
    (_, path) => `url('${base}/${path}')`
  );

  return html;
}

// Main function: render a repo at a specific commit
export async function renderAtCommit(owner, repo, sha) {
  const cacheKey = `render:${owner}/${repo}/${sha}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  // Get file tree
  const treeData = await getFileTree(owner, repo, sha);
  const tree = treeData.tree;

  // Detect repo type
  const repoType = detectRepoType(tree);
  if (repoType.type !== 'static') {
    return { error: repoType.type, framework: repoType.name };
  }

  // Find entry point
  const entryPoint = findEntryPoint(tree);
  if (!entryPoint) {
    return { error: 'no-html' };
  }

  // Fetch HTML
  const html = await getRawFile(owner, repo, sha, entryPoint);

  // Resolve assets
  const resolvedHtml = resolveAssets(html, owner, repo, sha);

  const result = { html: resolvedHtml, entryPoint };
  setCached(cacheKey, result);
  return result;
}

// Inject HTML into iframe — handles large files with Blob URL fallback
export function injectIntoIframe(iframe, html) {
  // Try srcdoc first
  if (html.length < 2 * 1024 * 1024) { // under 2MB
    iframe.srcdoc = html;
  } else {
    // Fall back to Blob URL for large files
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    iframe.src = url;
    iframe.onload = () => URL.revokeObjectURL(url);
  }
}