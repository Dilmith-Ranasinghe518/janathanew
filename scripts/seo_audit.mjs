#!/usr/bin/env node
/**
 * Zero-dependency SEO, Local GEO & AEO audit for janathanew.
 * Run from repo root: node scripts/seo_audit.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const checks = [];

function check(name, pass, detail) {
  checks.push({ name, pass, detail });
}

function read(rel) {
  const full = path.join(root, rel);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
}

const site = read('src/lib/site.ts');
const nextConfig = read('next.config.ts');
const layout = read('src/app/layout.tsx');
const robots = read('src/app/robots.ts');
const sitemap = read('src/app/sitemap.ts');
const homePage = read('src/app/page.tsx');
const partsPage = read('src/app/parts/page.tsx');
const partLayout = read('src/app/parts/[id]/layout.tsx');
const partPage = read('src/app/parts/[id]/page.tsx');
const modelPage = read('src/app/models/[slug]/page.tsx');
const shopByModelPage = read('src/app/shop-by-model/page.tsx');
const llmsRoute = read('src/app/llms.txt/route.ts');

check('Production default SITE_URL is https://www.janathamotors.com', Boolean(site?.includes('https://www.janathamotors.com')), 'src/lib/site.ts');
check('Apex janathamotors.com 301 redirect configured', Boolean(nextConfig?.includes('janathamotors.com') && nextConfig?.includes('permanent: true')), 'next.config.ts');
check('Root metadataBase & Organization/AutoPartsStore JSON-LD', Boolean(layout?.includes('metadataBase') && layout?.includes('organizationJsonLd')), 'src/app/layout.tsx');
check('robots.ts configures Googlebot & AI search crawlers', Boolean(robots?.includes('OAI-SearchBot') && robots?.includes('PerplexityBot') && robots?.includes('ClaudeBot')), 'src/app/robots.ts');
check('sitemap.ts includes /parts, /shop-by-model, /models/', Boolean(sitemap?.includes('/parts') && sitemap?.includes('/shop-by-model') && sitemap?.includes('/models/')), 'src/app/sitemap.ts');
check('Homepage is SSR with FAQPage JSON-LD', Boolean(homePage && !homePage.includes("'use client'") && homePage.includes('faqSchema')), 'src/app/page.tsx');
check('Parts catalog page is SSR', Boolean(partsPage && !partsPage.includes("'use client'") && partsPage.includes('getPublicParts')), 'src/app/parts/page.tsx');
check('Part detail page is SSR with 404 handling', Boolean(partPage && !partPage.includes("'use client'") && partPage.includes('notFound()')), 'src/app/parts/[id]/page.tsx');
check('Part detail Product schema includes offers availability without leaking prices', Boolean(partLayout?.includes('offers') && !partLayout?.includes('priceLKR') && !partLayout?.includes('partNumber')), 'src/app/parts/[id]/layout.tsx');
check('Shop-by-model page is SSR', Boolean(shopByModelPage && !shopByModelPage.includes("'use client'") && shopByModelPage.includes('getPublicModels')), 'src/app/shop-by-model/page.tsx');
check('Dedicated /models/[slug] SEO pages exist with CollectionPage + FAQPage', Boolean(modelPage?.includes('CollectionPage') && modelPage?.includes('faqSchema')), 'src/app/models/[slug]/page.tsx');
check('llms.txt endpoint exists without prices or part numbers', Boolean(llmsRoute && !llmsRoute.includes('priceLKR') && !llmsRoute.includes('partNumber')), 'src/app/llms.txt/route.ts');
check('BreadcrumbList added across sub-route layouts', Boolean(read('src/app/parts/layout.tsx')?.includes('breadcrumbSchema') && read('src/app/about/layout.tsx')?.includes('breadcrumbSchema') && read('src/app/contact/layout.tsx')?.includes('breadcrumbSchema')), 'src/app/*/layout.tsx');
check('Custom not-found.tsx & error.tsx pages exist', Boolean(read('src/app/not-found.tsx') && read('src/app/error.tsx')), 'src/app/not-found.tsx & src/app/error.tsx');

let failed = 0;
for (const c of checks) {
  const badge = c.pass ? 'PASS' : 'FAIL';
  console.log(`[${badge}] ${c.name} (${c.detail})`);
  if (!c.pass) failed += 1;
}

console.log(`\nSummary: ${checks.length - failed}/${checks.length} checks passed.`);
if (failed > 0) process.exitCode = 1;
