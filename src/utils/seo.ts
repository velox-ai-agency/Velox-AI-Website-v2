export interface SeoConfig {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalUrl?: string;
}

export function updateMetaTags(config: SeoConfig) {
  // Update document title
  document.title = config.title;

  // Update meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', config.description);

  // Update og:title
  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', config.ogTitle || config.title);
  }

  // Update og:description
  let ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', config.ogDescription || config.description);
  }

  // Update twitter:title
  let twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) {
    twTitle.setAttribute('content', config.ogTitle || config.title);
  }

  // Update twitter:description
  let twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) {
    twDesc.setAttribute('content', config.ogDescription || config.description);
  }

  // Update canonical
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', config.canonicalUrl || window.location.href);
}

// ---------------------------------------------------------------------------
// Path-based routing (SEO-friendly). Replaces the old hash routing so that
// each page has a real, crawlable URL (e.g. /services, /blog) instead of
// veloxai.work/#page=services which Google treats as the homepage.
// Old hash URLs still resolve for backward compatibility.
// ---------------------------------------------------------------------------

export const PAGE_TO_PATH: Record<string, string> = {
  home: '/',
  services: '/services',
  usecases: '/use-cases',
  blog: '/blog',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};

const PATH_TO_PAGE: Record<string, string> = {
  '/': 'home',
  '/services': 'services',
  '/use-cases': 'usecases',
  '/blog': 'blog',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy': 'privacy',
  '/privacy-policy': 'privacy',
  '/terms': 'terms',
  '/terms-of-service': 'terms',
};

function parseLegacyHash(): Record<string, string> | null {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return null;
  const params: Record<string, string> = {};
  for (const pair of hash.split('&')) {
    const [key, value] = pair.split('=');
    if (key) params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : '';
  }
  return params.page ? params : null;
}

export function parseHashParams(): Record<string, string> {
  // Backward compatibility: translate an old hash URL into route params.
  const legacy = parseLegacyHash();
  if (legacy) return legacy;

  const segments = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);

  if (segments.length === 0) return {};

  const page = PATH_TO_PAGE['/' + segments[0]] || 'home';
  const params: Record<string, string> = { page };

  const sub = segments[1] ? decodeURIComponent(segments[1]) : '';
  if (sub) {
    if (page === 'services') params.service = sub;
    else if (page === 'usecases') params.case = sub;
    else if (page === 'blog') params.id = sub;
  }
  return params;
}

export function setHashParams(params: Record<string, string>) {
  const page = params.page || 'home';
  let path = PAGE_TO_PATH[page] || '/';

  const sub = params.service || params.case || params.id;
  if (sub) path = path.replace(/\/$/, '') + '/' + encodeURIComponent(sub);

  // Clear any legacy hash so the canonical URL stays clean.
  if (window.location.hash) {
    window.history.replaceState({}, '', path);
  } else if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
}
