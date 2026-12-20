import { site } from '@/data/site';
import { members } from '@/data/members';
import { projects } from '@/data/projects';

// Sample people and projects stay out until they are replaced with real ones.
export default function sitemap() {
  return [
    '/', '/work', '/about', '/contact', '/privacy-policy', '/terms-of-service',
    ...projects.filter((p) => !p.sample).map((p) => `/work/${p.slug}`),
    ...members.filter((m) => !m.sample).map((m) => `/team/${m.slug}`),
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
