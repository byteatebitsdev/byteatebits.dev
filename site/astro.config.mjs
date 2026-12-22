// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// On/off switches for whole sections live in src/sections.json.
const sections = JSON.parse(readFileSync(new URL('./src/sections.json', import.meta.url), 'utf8'));

/** Adds the routes of each switched-on section from src/sections/. */
const optionalSections = {
  name: 'optional-sections',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (sections.homelab) {
        injectRoute({ pattern: '/homelab', entrypoint: './src/sections/homelab/index.astro' });
        injectRoute({ pattern: '/homelab/[slug]', entrypoint: './src/sections/homelab/[slug].astro' });
      }
      if (sections.f1) {
        injectRoute({ pattern: '/f1', entrypoint: './src/sections/f1.astro' });
      }
      if (sections.lego) {
        injectRoute({ pattern: '/lego', entrypoint: './src/sections/lego.astro' });
      }
    },
  },
};

export default defineConfig({
  site: 'https://byteatebits.dev',
  // Every page becomes /page/index.html, which S3 + CloudFront serve cleanly.
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  // The old /portfolio page now lives on the homepage.
  redirects: { '/portfolio': '/#experience' },
  integrations: [optionalSections],
});
