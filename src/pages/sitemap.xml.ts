import type { APIRoute } from 'astro';
import { APP_CONFIG } from '../config/app.config';
import { recipeService } from '../services/recipe.service';
import { HELP_SECTIONS } from '../data/help-sections';

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = () => {
  const recipes = recipeService.getAllRecipes();
  const lastmod = new Date().toISOString().split('T')[0];

  const staticPages: SitemapEntry[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/recipes', changefreq: 'weekly', priority: '0.9' },
    { path: '/guides', changefreq: 'monthly', priority: '0.8' },
    { path: '/help', changefreq: 'monthly', priority: '0.7' },
    { path: '/about', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy', changefreq: 'monthly', priority: '0.3' },
    { path: '/terms', changefreq: 'monthly', priority: '0.3' },
  ];

  const recipePages: SitemapEntry[] = recipes.map((r) => ({
    path: `/recipes/${r.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const guidePages: SitemapEntry[] = recipeService.getAllGuides().map((g) => ({
    path: `/guides/${g.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const helpPages: SitemapEntry[] = HELP_SECTIONS.map((s) => ({
    path: `/help/${s.slug}`,
    changefreq: 'monthly',
    priority: '0.6',
  }));

  const urls = [...staticPages, ...recipePages, ...guidePages, ...helpPages]
    .map(
      (entry) => `  <url>
    <loc>${new URL(entry.path, APP_CONFIG.url).toString()}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
