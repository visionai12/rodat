import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

function getDynamicSitemapXml(): string {
  try {
    const filePath = path.resolve(__dirname, 'src/data/blogPosts.ts');
    const content = fs.readFileSync(filePath, 'utf-8');
    const slugRegex = /slug:\s*['"]([^'"]+)['"]/g;
    const slugs: string[] = [];
    let match;
    while ((match = slugRegex.exec(content)) !== null) {
      if (!slugs.includes(match[1])) {
        slugs.push(match[1]);
      }
    }

    const blogEntries = slugs
      .map(
        (slug) => `  <url>
    <loc>https://rodataxi.es/blog/${slug}</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
      )
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Homepage -->
  <url>
    <loc>https://rodataxi.es/</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Services -->
  <url>
    <loc>https://rodataxi.es/services</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Booking & Direct Contact -->
  <url>
    <loc>https://rodataxi.es/booking</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Airport Transfers T1 & T2 -->
  <url>
    <loc>https://rodataxi.es/aeropuerto-barcelona-t1-t2</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Official Tariffs 2026 -->
  <url>
    <loc>https://rodataxi.es/tarifas-taxi-barcelona-2026</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Barrios Hub -->
  <url>
    <loc>https://rodataxi.es/barrios-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Barrio Sub-Pages -->
  <url>
    <loc>https://rodataxi.es/taxi-eixample-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-gracia-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sarria-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sants-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sant-marti-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-lhospitalet-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Blog Hub -->
  <url>
    <loc>https://rodataxi.es/blog</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Dynamic Blog Articles (${slugs.length} posts from src/data/blogPosts.ts) -->
${blogEntries}
</urlset>
`;
  } catch (err) {
    console.error('Error generating dynamic sitemap from blogPosts:', err);
    try {
      return fs.readFileSync(path.resolve(__dirname, 'public/sitemap.xml'), 'utf-8');
    } catch {
      return '';
    }
  }
}

function seoFilesPlugin(): Plugin {
  return {
    name: 'seo-files-server',
    buildStart() {
      // Synchronize public/sitemap.xml with all dynamic blog posts before building
      const xml = getDynamicSitemapXml();
      if (xml) {
        fs.writeFileSync(path.resolve(__dirname, 'public/sitemap.xml'), xml, 'utf-8');
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          try {
            const robots = fs.readFileSync(path.resolve(__dirname, 'public/robots.txt'), 'utf-8');
            res.end(robots);
          } catch {
            res.end("User-agent: *\nAllow: /\n\nSitemap: https://rodataxi.es/sitemap.xml\n");
          }
          return;
        }
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          const xml = getDynamicSitemapXml();
          res.end(xml);
          return;
        }
        if (url === '/google1795b228ca5c69f2.html') {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          try {
            const verification = fs.readFileSync(path.resolve(__dirname, 'public/google1795b228ca5c69f2.html'), 'utf-8');
            res.end(verification);
          } catch {
            res.statusCode = 404;
            res.end("Not found");
          }
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
