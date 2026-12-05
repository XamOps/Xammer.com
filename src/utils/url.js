/*
 * The production server (nginx) serves each page from a pre-rendered
 * folder (build/<route>/index.html), so "/contact" is answered with a
 * 301 redirect to "/contact/". Every URL we expose to crawlers (links,
 * canonicals, og:url, JSON-LD, sitemap) must therefore use the trailing-slash
 * form, otherwise Google reports "Page with redirect" and refuses to index.
 *
 * Plain ES module with no imports so the build script can load it in Node.
 */
export const SITE_ORIGIN = 'https://xammer.com';

// Last path segment contains a dot -> a file (sitemap.xml, logo.png, ...).
const isFilePath = (pathname) => /\.[a-z0-9]+$/i.test(pathname.split('/').pop());

/**
 * Add a trailing slash to an internal path or absolute xammer.com URL,
 * keeping any ?query and #hash. External URLs, files, mailto:/tel:, and
 * pure hash/query links are returned unchanged.
 */
export const withTrailingSlash = (url) => {
  if (typeof url !== 'string' || url === '') return url;

  let prefix = '';
  let rest = url;
  if (url.startsWith(SITE_ORIGIN)) {
    prefix = SITE_ORIGIN;
    rest = url.slice(SITE_ORIGIN.length);
    if (rest !== '' && !/^[/?#]/.test(rest)) return url; // e.g. https://xammer.com.evil
  } else if (!url.startsWith('/') || url.startsWith('//')) {
    return url;
  }

  const match = rest.match(/^([^?#]*)(.*)$/);
  const pathname = match[1];
  const suffix = match[2];
  if (pathname === '') return `${prefix}/${suffix}`;
  if (pathname.endsWith('/') || isFilePath(pathname)) return url;
  return `${prefix}${pathname}/${suffix}`;
};

/** Recursively apply withTrailingSlash to every xammer.com URL in a JSON-LD object. */
export const normalizeSchemaUrls = (value) => {
  if (typeof value === 'string') {
    return value.startsWith(SITE_ORIGIN) ? withTrailingSlash(value) : value;
  }
  if (Array.isArray(value)) return value.map(normalizeSchemaUrls);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, normalizeSchemaUrls(v)]));
  }
  return value;
};

/** Strip a trailing slash from a router pathname, for comparisons. */
export const stripTrailingSlash = (pathname) =>
  pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
