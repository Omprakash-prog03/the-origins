/**
 * THE ORIGINS - Simple Development Server
 * Serves the application on http://localhost:3000
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Parse URL
  let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);

  // Serve index.html for SPA routes
  if (req.url.startsWith('#') || (req.url.length > 1 && !path.extname(req.url))) {
    filePath = path.join(__dirname, 'index.html');
  }

  // Security: prevent directory traversal
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Read and serve file
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Try to serve index.html for unknown routes
      fs.readFile(path.join(__dirname, 'index.html'), (indexErr, indexData) => {
        if (indexErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('404 - Not Found');
        } else {
          res.writeHead(200, { 'Content-Type': mimeTypes['.html'] });
          res.end(indexData);
        }
      });
    } else {
      const ext = path.extname(filePath);
      const contentType = mimeTypes[ext] || 'application/octet-stream';

      // Add caching headers
      const maxAge = ext === '.js' || ext === '.css' ? 86400 : 3600;
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': `public, max-age=${maxAge}`
      });

      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║          🌍 THE ORIGINS - Development Server 🌍          ║
║                                                           ║
║  Server running at: http://localhost:${PORT}              ║
║                                                           ║
║  📖 Open in browser: http://localhost:${PORT}             ║
║  🚀 Ready to explore history!                            ║
║                                                           ║
║  Press Ctrl+C to stop the server                         ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Server stopped. Goodbye!');
  process.exit(0);
});
