import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Gzip every compressible response (HTML, JS, CSS, JSON, SVG, XML)
app.use(compression());

const distDir = path.resolve(__dirname, 'dist');
const publicDir = path.resolve(__dirname, 'public');

// 1. Google Search Console Verification File
app.get('/google1795b228ca5c69f2.html', (_req, res) => {
  const filePath = fs.existsSync(path.join(distDir, 'google1795b228ca5c69f2.html'))
    ? path.join(distDir, 'google1795b228ca5c69f2.html')
    : path.join(publicDir, 'google1795b228ca5c69f2.html');

  if (fs.existsSync(filePath)) {
    res.type('text/html; charset=utf-8').sendFile(filePath);
  } else {
    res.status(404).send('Not Found');
  }
});

// 2. Robots.txt
app.get('/robots.txt', (_req, res) => {
  const filePath = fs.existsSync(path.join(distDir, 'robots.txt'))
    ? path.join(distDir, 'robots.txt')
    : path.join(publicDir, 'robots.txt');

  if (fs.existsSync(filePath)) {
    res.type('text/plain; charset=utf-8').sendFile(filePath);
  } else {
    res.type('text/plain; charset=utf-8').send("User-agent: *\nAllow: /\n\nSitemap: https://rodataxi.es/sitemap.xml\n");
  }
});

// 3. Sitemap.xml
app.get('/sitemap.xml', (_req, res) => {
  const filePath = fs.existsSync(path.join(distDir, 'sitemap.xml'))
    ? path.join(distDir, 'sitemap.xml')
    : path.join(publicDir, 'sitemap.xml');

  if (fs.existsSync(filePath)) {
    res.type('application/xml; charset=utf-8').sendFile(filePath);
  } else {
    res.status(404).send('Not Found');
  }
});

// 4. Static assets from dist
app.use(express.static(distDir, {
  maxAge: '1y',
  index: false,
}));

// 5. Catch-all fallback to index.html for React Router BrowserRouter
app.get('*', (_req, res) => {
  const distIndex = path.join(distDir, 'index.html');
  if (fs.existsSync(distIndex)) {
    res.sendFile(distIndex);
  } else {
    res.sendFile(path.join(__dirname, 'index.html'));
  }
});

app.listen(port, () => {
  console.log(`RodaTaxi server listening on http://0.0.0.0:${port}`);
});
