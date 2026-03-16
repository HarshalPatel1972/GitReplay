export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET',
        }
      });
    }

    // Parse path: /owner/repo/sha/filepath
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length < 3) {
      return new Response('Usage: /owner/repo/sha/filepath', { status: 400 });
    }

    const owner = parts[0];
    const repo = parts[1];
    const sha = parts[2];
    const filePath = parts.slice(3).join('/') || 'index.html';

    // Build raw GitHub URL
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${sha}/${filePath}`;

    try {
      const response = await fetch(rawUrl);

      // If file not found and no extension — try as folder with index.html
      if (!response.ok && !filePath.includes('.')) {
        const indexUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${sha}/${filePath}/index.html`;
        const indexResponse = await fetch(indexUrl);
        if (indexResponse.ok) {
          const content = await indexResponse.arrayBuffer();
          return new Response(content, {
            headers: {
              'Content-Type': 'text/html; charset=utf-8',
              'Access-Control-Allow-Origin': '*',
              'Cache-Control': 'public, max-age=31536000',
              'X-Frame-Options': 'ALLOWALL',
              'Content-Security-Policy': 'frame-ancestors *',
            }
          });
        }
      }

      if (!response.ok) {
        return new Response(`File not found: ${filePath}`, { status: 404 });
      }

      // Detect correct MIME type
      const ext = filePath.split('.').pop().toLowerCase();
      const mimeTypes = {
        'html': 'text/html; charset=utf-8',
        'htm':  'text/html; charset=utf-8',
        'css':  'text/css; charset=utf-8',
        'js':   'application/javascript; charset=utf-8',
        'mjs':  'application/javascript; charset=utf-8',
        'json': 'application/json',
        'png':  'image/png',
        'jpg':  'image/jpeg',
        'jpeg': 'image/jpeg',
        'gif':  'image/gif',
        'svg':  'image/svg+xml',
        'ico':  'image/x-icon',
        'webp': 'image/webp',
        'woff': 'font/woff',
        'woff2':'font/woff2',
        'ttf':  'font/ttf',
        'otf':  'font/otf',
        'mp4':  'video/mp4',
        'webm': 'video/webm',
        'mp3':  'audio/mpeg',
        'pdf':  'application/pdf',
        'xml':  'application/xml',
        'txt':  'text/plain',
      };

      const contentType = mimeTypes[ext] || 'application/octet-stream';
      const content = await response.arrayBuffer();

      return new Response(content, {
        headers: {
          'Content-Type': contentType,
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=31536000',
          'X-Frame-Options': 'ALLOWALL',
          'Content-Security-Policy': 'frame-ancestors *',
        }
      });

    } catch (err) {
      return new Response(`Error: ${err.message}`, { status: 500 });
    }
  }
};
