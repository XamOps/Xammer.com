import { ArrowRight } from 'lucide-react';
import { Link } from '../../components/common/Link';
import SEO from '../../components/common/SEO';
import PageHero from '../../components/common/PageHero';
import FAQAccordion from '../../components/common/FAQAccordion';
import RichText, { toPlainText } from '../../components/content/RichText';
import { SITE_URL, PUBLISHER, ratedProduct } from '../../data/schemaDefaults';
import './NoidaLandingPage.css';
import './ProblemBlogPage.css';

const countWords = (post) =>
  [post.subtitle, ...post.intro, ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs])]
    .map(toPlainText)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

const buildSchemas = (post) => {
  const canonical = `${SITE_URL}${post.path}`;
  const image = `${SITE_URL}${post.image}`;
  const h1 = `${post.heroTitle} ${post.heroHighlight}`.trim();
  const uspSummary = post.usps.map((u) => `${u.value} ${u.label}`).join(', ');

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: post.metaTitle,
      description: post.metaDescription,
      inLanguage: 'en-IN',
      primaryImageOfPage: { '@type': 'ImageObject', url: image, caption: post.ogImageAlt },
      publisher: PUBLISHER,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${canonical}#blogposting`,
      headline: h1,
      alternativeHeadline: toPlainText(post.subtitle),
      description: post.metaDescription,
      url: canonical,
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      image: { '@type': 'ImageObject', url: image, width: 1200, height: 613, caption: post.ogImageAlt },
      keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
      articleSection: post.category,
      about: [post.primaryKeyword, ...post.secondaryKeywords].map((name) => ({ '@type': 'Thing', name })),
      abstract: `${post.title}: ${uspSummary}.`,
      wordCount: countWords(post),
      inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: 'Xammer', url: SITE_URL },
      publisher: PUBLISHER,
      datePublished: post.datePublished,
      dateModified: post.dateModified || post.datePublished,
      isPartOf: {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        name: 'Xammer Blog & Insights',
        url: `${SITE_URL}/blog`,
        publisher: PUBLISHER,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: post.schemaService.name,
      serviceType: post.schemaService.serviceType,
      description: `${post.schemaService.description} Key highlights: ${uspSummary}.`,
      url: canonical,
      image,
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      provider: { '@type': 'Organization', name: 'Xammer', url: SITE_URL },
    },
    ratedProduct({
      url: canonical,
      name: post.schemaService.name,
      description: `${post.schemaService.description} Key highlights: ${uspSummary}.`,
      image,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: toPlainText(f.a) },
      })),
    },
  ];
};

const ProblemBlogPage = ({ post }) => {
  const canonical = `${SITE_URL}${post.path}`;
  const faqItems = post.faqs.map((f) => ({ q: f.q, a: toPlainText(f.a) }));

  return (
    <>
      <SEO
        title={post.metaTitle}
        description={post.metaDescription}
        keywords={[post.primaryKeyword, ...post.secondaryKeywords].join(', ')}
        canonical={canonical}
        ogImage={`${SITE_URL}${post.image}`}
        ogImageAlt={post.ogImageAlt}
        ogType="article"
        schemas={buildSchemas(post)}
      />
      <main>
        <PageHero
          badge={post.heroBadge}
          title={post.heroTitle}
          highlight={post.heroHighlight}
          subtitle={post.heroSubtitle}
          accent={post.accent}
        />

        <section className="article section">
          <div className="container article__wrapper">
            <div className="article__intro">
              <div className="article__intro-copy">
                <h2 className="article__eyebrow pb__subtitle">
                  <RichText text={post.subtitle} />
                </h2>
                {post.intro.map((p, i) => (
                  <p key={i}><RichText text={p} /></p>
                ))}
                <div className="pb__meta">
                  <span>{post.category}</span>
                  <span>{post.readTime} read</span>
                  <time dateTime={post.datePublished}>{post.dateLabel}</time>
                </div>
              </div>
              <img
                src={post.image}
                alt={post.imageAlt}
                className="article__hero-img"
                width="1200"
                height="613"
              />
            </div>

            <article className="article__content">
              <div className="usp-grid">
                {post.usps.map((u, i) => (
                  <div className="usp-card" key={i}>
                    <strong><span className="pb__usp-value">{u.value}</span> {u.label}</strong>
                    <p>{u.desc}</p>
                  </div>
                ))}
              </div>

              {post.sections.map((s, i) => (
                <div className="pb__section" key={i}>
                  <h2>{s.heading}</h2>
                  {s.paragraphs.map((p, j) => (
                    <p key={j}><RichText text={p} /></p>
                  ))}
                </div>
              ))}

              <aside className="pb__cta">
                <div>
                  <p className="pb__cta-label">{post.cta.label}</p>
                  <p className="pb__cta-text"><RichText text={post.cta.text} /></p>
                </div>
                <Link to={post.cta.href} className="btn-primary">
                  {post.cta.button} <ArrowRight size={16} />
                </Link>
              </aside>

              {post.related?.length > 0 && (
                <nav className="pb__related" aria-label="Related guides">
                  <p className="pb__related-title">Related reading</p>
                  <div className="pb__related-links">
                    {post.related.map((r) => (
                      <Link key={r.href} to={r.href}>{r.label} →</Link>
                    ))}
                  </div>
                </nav>
              )}

              <h2>{post.faqHeading}</h2>
              <FAQAccordion items={faqItems} />
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export default ProblemBlogPage;
