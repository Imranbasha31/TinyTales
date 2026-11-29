import { writeFileSync } from 'fs';
import { resolve } from 'path';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://tinytales.in';

const staticRoutes = [
  '',
  '/shop',
  '/shop/toys',
  '/shop/clothing',
  '/shop/books',
  '/shop/baby-essentials',
  '/shop/gifts',
  '/shop/sale',
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/cart',
  '/wishlist',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/shipping',
  '/returns',
  '/cancellation',
  '/faq',
];

const dynamicRoutes = [
  // These would be populated from database in production
  // For now, we include placeholder patterns
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  
  const urls = staticRoutes.map(route => ({
    url: `${BASE_URL}${route}`,
    lastmod: today,
    changefreq: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(url => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const outputPath = resolve(process.cwd(), 'public', 'sitemap.xml');
  writeFileSync(outputPath, sitemap);
  console.log(`Sitemap generated at ${outputPath}`);
  console.log(`${urls.length} URLs included`);
}

generateSitemap();