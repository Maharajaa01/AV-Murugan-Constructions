import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_SITE_URL,
  DEFAULT_TITLE,
  buildBusinessJsonLd,
  siteRoutes,
} from './src/data/seo';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
  const escapeAttr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

  return {
    plugins: [
      // SEO: fills the static <head> (title, description, keywords, canonical, Open Graph, JSON-LD)
      // from src/data/seo.ts, and writes sitemap.xml + robots.txt at build time.
      {
        name: 'seo-head-and-sitemap',
        transformIndexHtml(html: string): string {
          return html
            .replace(/__SITE_TITLE__/g, escapeAttr(DEFAULT_TITLE))
            .replace(/__SITE_DESCRIPTION__/g, escapeAttr(DEFAULT_DESCRIPTION))
            .replace(/__SITE_KEYWORDS__/g, escapeAttr(DEFAULT_KEYWORDS.join(', ')))
            .replace(/__SITE_URL__/g, siteUrl)
            .replace(/__BUSINESS_JSONLD__/g, JSON.stringify(buildBusinessJsonLd(siteUrl)).replace(/</g, '\\u003c'));
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) return;
          const today = new Date().toISOString().slice(0, 10);
          const urls = siteRoutes()
            .map((r) => {
              const priority = r === '/' ? '1.0' : '0.8';
              return `  <url>\n    <loc>${siteUrl}${r === '/' ? '/' : r}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
            })
            .join('\n');
          fs.writeFileSync(
            path.resolve(distDir, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
          );
          fs.writeFileSync(
            path.resolve(distDir, 'robots.txt'),
            `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
          );
        },
      },
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
