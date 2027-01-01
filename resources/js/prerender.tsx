/**
 * Runs at the end of `npm run build`. Renders the header, footer and fixed pages to HTML files, which Laravel
 * sends first, so visitors and search engines see the content before any JavaScript runs.
 */
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Footer } from '@/components/Footer';
import HomeClient from '@/components/HomeClient';
import { Navbar } from '@/components/Navbar';
import { FloatingWhatsApp } from '@/components/QuickInquiryModal';
import About from '@/pages/about';
import Contact from '@/pages/contact';
import Privacy from '@/pages/legal/privacy-policy';
import Terms from '@/pages/legal/terms-of-service';
import Warranty from '@/pages/legal/warranty-policy';
import NotFound from '@/pages/not-found';
import Tracking from '@/pages/tracking';

const out = path.resolve('resources/prerendered');
fs.rmSync(out, { recursive: true, force: true });

function write(name: string, element: React.ReactElement, pathname = '/') {
  (globalThis as { __PATH__?: string }).__PATH__ = pathname;
  const file = path.join(out, `${name}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderToStaticMarkup(element));
}

write('header', <Navbar />, '');
write('footer', <><Footer /><FloatingWhatsApp /></>);
write('home', <HomeClient />);
write('about', <About />);
write('contact', <Contact />);
write('tracking', <Tracking />);
write('legal/privacy-policy', <Privacy />);
write('legal/terms-of-service', <Terms />);
write('legal/warranty-policy', <Warranty />);
write('not-found', <NotFound />);
console.log('Pre-rendered pages saved to resources/prerendered');
