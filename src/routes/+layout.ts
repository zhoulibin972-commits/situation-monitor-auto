import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';

injectSpeedInsights();

// Enable prerendering for static site generation
export const prerender = true;
export const ssr = false;
