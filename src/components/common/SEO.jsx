import { Helmet } from 'react-helmet-async';
import { withTrailingSlash, normalizeSchemaUrls } from '../../utils/url';

const SITE_NAME   = 'Xammer';
const AUTHOR      = 'Xammer IT Solutions';
const TWITTER     = '@XammerUni';
const OG_W        = '1200';
const OG_H        = '630';

const SEO = ({
  title,
  description,
  keywords,
  canonical: rawCanonical,
  ogImage,
  ogImageAlt,
  ogType = 'website',
  schemas = [],
  noIndex = false,
}) => {
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';
  // Pages are served at "/path/" (no-slash URLs 301 there), so canonical and
  // every xammer.com URL inside JSON-LD must use the trailing-slash form.
  const canonical = withTrailingSlash(rawCanonical);

  return (
    <Helmet>
      {/* ── Primary ─────────────────────────────────────────── */}
      <title>{title}</title>
      <meta name="title"       content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots"  content={robots} />
      <meta name="author"  content={AUTHOR} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* ── Open Graph / Facebook ───────────────────────────── */}
      <meta property="og:type"        content={ogType} />
      <meta property="og:site_name"   content={SITE_NAME} />
      <meta property="og:locale"      content="en_IN" />
      <meta property="og:title"       content={title} />
      <meta property="og:description" content={description} />
      {canonical && <meta property="og:url" content={canonical} />}
      {ogImage   && <meta property="og:image"        content={ogImage} />}
      {ogImage   && <meta property="og:image:width"  content={OG_W} />}
      {ogImage   && <meta property="og:image:height" content={OG_H} />}
      {ogImage   && ogImageAlt && <meta property="og:image:alt" content={ogImageAlt} />}

      {/* ── Twitter Card ────────────────────────────────────── */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:site"        content={TWITTER} />
      <meta name="twitter:title"       content={title} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      {ogImage && ogImageAlt && <meta name="twitter:image:alt" content={ogImageAlt} />}

      {/* ── JSON-LD Schemas ─────────────────────────────────── */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(normalizeSchemaUrls(schema))}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
