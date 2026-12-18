/**
 * Prefix a root-relative path with Astro's configured `BASE_URL` so links and
 * static assets resolve on both subpath previews (e.g. /DearwayPost/) and apex domains (/).
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) {
    return path;
  }
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
  if (path === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${path}`;
}
