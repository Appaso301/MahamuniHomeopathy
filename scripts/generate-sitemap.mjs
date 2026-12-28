import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outputDirectory = path.resolve('dist/mahamuni-homeopathy-hospital');
const siteOrigin = process.env.SITE_ORIGIN;
const routes = [
  '/',
  '/about',
  '/doctors',
  '/treatments',
  '/conditions',
  '/gallery',
  '/articles',
  '/articles/preparing-for-a-healthcare-consultation',
  '/articles/taking-part-in-care-decisions',
  '/articles/using-online-health-information',
  '/appointments',
  '/contact'
];

if (!siteOrigin) {
  console.warn('SITE_ORIGIN is not set; sitemap generation skipped. Set it to the verified production origin before deployment.');
  process.exit(0);
}

const originUrl = new URL(siteOrigin);
if (!['http:', 'https:'].includes(originUrl.protocol)
  || originUrl.username
  || originUrl.password
  || originUrl.pathname !== '/'
  || originUrl.search
  || originUrl.hash) {
  throw new Error('SITE_ORIGIN must be an http(s) origin without credentials, a path, query, or fragment.');
}

const origin = originUrl.origin;
const sitemapEntries = routes
  .map((route) => `  <url><loc>${new URL(route, origin).href}</loc></url>`)
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
const sitemapPath = path.join(outputDirectory, 'sitemap.xml');
const robotsPath = path.join(outputDirectory, 'robots.txt');
const indexPath = path.join(outputDirectory, 'index.html');

await writeFile(sitemapPath, sitemap, 'utf8');

const robots = await readFile(robotsPath, 'utf8');
const robotsWithoutSitemap = robots
  .split(/\r?\n/)
  .filter((line) => !/^Sitemap:/i.test(line))
  .join('\n')
  .trimEnd();
await writeFile(robotsPath, `${robotsWithoutSitemap}\nSitemap: ${origin}/sitemap.xml\n`, 'utf8');

const indexHtml = await readFile(indexPath, 'utf8');
const siteOriginTag = `<meta name="site-origin" content="${origin}">`;
const updatedIndexHtml = indexHtml.includes('name="site-origin"')
  ? indexHtml.replace(/<meta name="site-origin" content="[^"]*">/, siteOriginTag)
  : indexHtml.replace('</head>', `  ${siteOriginTag}\n</head>`);

if (updatedIndexHtml === indexHtml && !indexHtml.includes('name="site-origin"')) {
  throw new Error('Could not inject the configured SITE_ORIGIN into the built index.html.');
}

await writeFile(indexPath, updatedIndexHtml, 'utf8');
console.log(`Generated sitemap.xml for ${origin}.`);
