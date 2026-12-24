export const VERSIONS = ['1.x', '2.x', '3.0', '3.1', '3.2', '3.3', '3.4'];
export const API_UPDATE_VERSIONS = VERSIONS.filter(version => version.startsWith('3.'));

/** Public edition root, shared by tutorials, videos, API and assets. */
export function editionRoot(language, version) {
  if (language === 'en') return '/docs/en/' + version;
  return version === '3.4' ? '/docs' : '/docs/' + version;
}

export function parseEditionPath(value) {
  const match = value.match(/^\/docs(?:\/(en)\/([12]\.x|3\.[0-4])|\/([12]\.x|3\.[0-4]))?(?:\/|$)(.*)/);
  if (!match) return null;
  return { language: match[1] || 'zh', version: match[2] || match[3] || '3.4', relative: match[4] };
}

/** Explicit website routes outside the documentation edition. */
export function isWebsitePath(value) {
  const pathname = value.split(/[?#]/, 1)[0];
  return pathname === '/' || pathname === '/en/' ||
    /^\/(?:en\/)?(?:download|news|cases|demo)(?:\/|$)/.test(pathname) ||
    /^\/3\.x\/demo(?:\/|$)/.test(pathname);
}

export function publishReference(value, base) {
  if (!value || typeof value !== 'string' || isWebsitePath(value)) return value;
  const match = value.match(/^\/(zh|en)\/([12]\.x|3\.[0-4])(?:\/|$)(.*)/);
  if (match) return editionRoot(match[1], match[2]) + '/' + match[3];
  if (!value.startsWith('/') || value.startsWith('//') || value === base || value.startsWith('/docs/'))
    return value;
  return base + value;
}
