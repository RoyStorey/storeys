import { defineConfig } from 'astro/config';

// Older computers & browsers are a big part of our audience, so the build
// rewrites modern CSS (e.g. `inset`, nesting, new color syntax) and JS into
// forms older Safari / Chrome / Edge / Firefox understand.
const v = (major) => major << 16;
const cssTargets = { safari: v(12), ios_saf: v(12), chrome: v(64), edge: v(79), firefox: v(67) };
const jsTargets = ['chrome64', 'edge79', 'firefox67', 'safari12'];

export default defineConfig({
  site: 'https://storeyfireplace.net',
  image: { layout: 'constrained' },
  vite: {
    css: {
      transformer: 'lightningcss',
      lightningcss: { targets: cssTargets },
    },
    build: {
      target: jsTargets,
      cssMinify: 'lightningcss',
    },
  },
});
