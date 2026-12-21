import type { APIRoute } from 'astro';
import { ruta } from '../data/sitio';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(ruta('/sitemap-index.xml'), site)}\n`);
