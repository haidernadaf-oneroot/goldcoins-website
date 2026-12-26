// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { SITE } from './src/config/site.ts';
import rehypeScrollableTables from './src/lib/rehype-scrollable-tables.mjs';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  markdown: { rehypePlugins: [rehypeScrollableTables] },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !page.includes('/design-system') &&
        !page.includes('/404') &&
        !page.includes('/thank-you') &&
        !page.includes('/enquiry-thanks'),
      changefreq: 'weekly',
      lastmod: new Date(),
      serialize(item) {
        const u = new URL(item.url).pathname;
        // Crawl priority follows revenue priority.
        if (u === '/') item.priority = 1.0;
        else if (u.startsWith('/day-outing')) item.priority = 0.95;
        else if (u.startsWith('/corporate-team-outing') || u.startsWith('/weddings')) item.priority = 0.9;
        else if (u.startsWith('/near/')) item.priority = 0.85;
        else if (u.startsWith('/stay')) item.priority = 0.8;
        else if (u.startsWith('/sunday-brunch') || u.startsWith('/birthday') || u.startsWith('/family')) item.priority = 0.8;
        else if (u.startsWith('/blog')) { item.priority = 0.6; item.changefreq = 'monthly'; }
        else if (['/terms/', '/privacy/', '/cancellation-policy/'].includes(u)) { item.priority = 0.2; item.changefreq = 'yearly'; }
        else item.priority = 0.6;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
});
