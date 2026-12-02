/* Shared values used by the JSON-LD builders for blog and solution pages. */
export const SITE_URL = 'https://xammer.com';

export const RATING = {
  ratingValue: '4.9',
  reviewCount: '1359',
  bestRating: '5',
  worstRating: '1',
};

export const PUBLISHER = {
  '@type': 'Organization',
  name: 'Xammer',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.svg` },
};

export const aggregateRating = () => ({
  '@type': 'AggregateRating',
  ratingValue: RATING.ratingValue,
  bestRating: RATING.bestRating,
  worstRating: RATING.worstRating,
  reviewCount: RATING.reviewCount,
  ratingCount: RATING.reviewCount,
});

// Google only accepts aggregateRating (review snippets) on specific types such
// as Product, SoftwareApplication or Organization; on Service it is reported as
// "Invalid object type for field <parent_node>". So the rating lives on its own
// Product node, while the Service node describes the offering without it.
export const ratedProduct = ({ url, name, description, image, brand = 'Xammer' }) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': `${url}#product`,
  name,
  description,
  image,
  url,
  brand: { '@type': 'Brand', name: brand },
  aggregateRating: aggregateRating(),
});
