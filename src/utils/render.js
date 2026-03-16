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

// Replace all relative asset URLs in HTML
export async function resolveAndInlineAssets(html, owner, repo, sha) {
  const base = `https://raw.githubusercontent.com/${owner}/${repo}/${sha}`;

  // Step 1 — Inline all CSS <link> tags
  const cssLinkRegex = /<link[^>]+rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
  const cssMatches = [...html.matchAll(cssLinkRegex)];

  for (const match of cssMatches) {
    const href = match[1];
    if (href.startsWith('http') || href.startsWith('//') || href.startsWith('data:')) continue;

    try {
      const cssUrl = `${base}/${href.replace(/^\//, '')}`;
      const response = await fetch(cssUrl);
      const cssText = await response.text();

      // Also resolve url() inside CSS (for background images fonts etc)
      const resolvedCss = cssText.replace(
        /url\(["']?(?!https?:\/\/|\/\/|data:)([^"')]+)["']?\)/gi,
        (_, path) => {
          const dir = href.includes('/') ? href.substring(0, href.lastIndexOf('/') + 1) : '';
          return `url('${base}/${dir}${path}')`;
        }
      );

      html = html.replace(match[0], `<style>${resolvedCss}</style>`);
    } catch (e) {
      // If CSS fails to fetch — remove the broken link tag silently
      html = html.replace(match[0], `<!-- CSS failed to load: ${href} -->`);
    }
  }

  // Also handle <link href="..."> that comes before rel="stylesheet"
  const cssLinkRegex2 = /<link[^>]+href=["']([^"']+)["'][^>]*rel=["']stylesheet["'][^>]*>/gi;
  const cssMatches2 = [...html.matchAll(cssLinkRegex2)];

  for (const match of cssMatches2) {
    const href = match[1];
    if (href.startsWith('http') || href.startsWith('//') || href.startsWith('data:')) continue;

    try {
      const cssUrl = `${base}/${href.replace(/^\//, '')}`;
      const response = await fetch(cssUrl);
      const cssText = await response.text();
      const resolvedCss = cssText.replace(
        /url\(["']?(?!https?:\/\/|\/\/|data:)([^"')]+)["']?\)/gi,
        (_, path) => {
          const dir = href.includes('/') ? href.substring(0, href.lastIndexOf('/') + 1) : '';
          return `url('${base}/${dir}${path}')`;
        }
      );
      html = html.replace(match[0], `<style>${resolvedCss}</style>`);
    } catch (e) {
      html = html.replace(match[0], `<!-- CSS failed to load: ${href} -->`);
    }
  }

  // Step 2 — Inline all external <script src="..."> tags
  const scriptRegex = /<script[^>]+src=["']([^"']+)["'][^>]*><\/script>/gi;
  const scriptMatches = [...html.matchAll(scriptRegex)];

  for (const match of scriptMatches) {
    const src = match[1];
    if (src.startsWith('http') || src.startsWith('//') || src.startsWith('data:')) continue;

    try {
      const jsUrl = `${base}/${src.replace(/^\//, '')}`;
      const response = await fetch(jsUrl);
      const jsText = await response.text();
      html = html.replace(match[0], `<script>${jsText}</script>`);
    } catch (e) {
      html = html.replace(match[0], `<!-- JS failed to load: ${src} -->`);
    }
  }

  // Step 3 — Replace relative image src with absolute raw GitHub URLs
  // Images don't have MIME type issues — absolute URLs work fine
  html = html.replace(
    /(<img[^>]+src=["'])(?!https?:\/\/|\/\/|data:)([^"']+)(["'])/gi,
    (_, before, path, after) => `${before}${base}/${path.replace(/^\//, '')}${after}`
  );

    // Step 4 — Replace any remaining relative href on anchor tags
  // Replace ALL anchor tags — add onclick that prevents default navigation
  // and optionally opens in new tab
  html = html.replace(
    /<a\s([^>]*?)href=["'](?!#|mailto:|tel:|javascript:)(.*?)["']([^>]*?)>/gi,
    (match, before, href, after) => {
      // If it's an external link — open in new tab
      if (href.startsWith('http') || href.startsWith('//')) {
        return `<a ${before}href="${href}"${after} target="_blank" rel="noopener">`;
      }
      // If it's an internal link — block navigation completely
      // Store the original href as data attribute for reference
      return `<a ${before}href="#"${after} data-original-href="${href}" onclick="event.preventDefault(); return false;">`;
    }
  );

  // Step 5 — Replace any video/audio sources
  html = html.replace(
    /(<source[^>]+src=["'])(?!https?:\/\/|\/\/|data:)([^"']+)(["'])/gi,
    (_, before, path, after) => `${before}${base}/${path.replace(/^\//, '')}${after}`
  );

  // In resolveAndInlineAssets — append this script at the end of html
  const interceptScript = `
<script>
  // GitReplay: intercept all link clicks to prevent iframe navigation
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    // Allow external links to open in new tab
    if (href.startsWith('http') || href.startsWith('//')) {
      e.preventDefault();
      window.open(href, '_blank', 'noopener');
      return;
    }
    // Block all internal navigation completely
    e.preventDefault();
    e.stopPropagation();
  }, true);

  // Also prevent form submissions from navigating
  document.addEventListener('submit', function(e) {
    e.preventDefault();
  }, true);
</script>
`;

  // Append before closing body tag if it exists, otherwise at the end
  if (html.includes('</body>')) {
    html = html.replace('</body>', interceptScript + '</body>');
  } else {
    html = html + interceptScript;
  }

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
  const resolvedHtml = await resolveAndInlineAssets(html, owner, repo, sha);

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


