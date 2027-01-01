#!/usr/bin/env node
/**
 * Makes the small WebP copies used by the home slideshow and the About page (public/optimized).
 * Run `npm run images` after changing a slide in Hero.tsx or a photo in public/images/leadership.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const hero = [...fs.readFileSync('resources/js/components/Hero.tsx', 'utf8').matchAll(/'(\/uploads\/[^']+)'/g)].map((m) => m[1]);
const leaders = fs.readdirSync('public/images/leadership').filter((f) => /\.(jpe?g|png|webp)$/.test(f)).map((f) => `/images/leadership/${f}`);

fs.mkdirSync('public/optimized', { recursive: true });
for (const [files, widths] of [[hero, [828, 1920]], [leaders, [160]]]) {
  for (const file of files) {
    for (const width of widths) {
      await sharp(`public${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 75 })
        .toFile(`public/optimized/${path.parse(file).name}-${width}.webp`);
    }
  }
}
console.log(`Prepared ${hero.length} slides and ${leaders.length} photos`);
