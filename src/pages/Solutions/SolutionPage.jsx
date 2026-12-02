import {
  Activity, AlarmClock, BellRing, Boxes, ChartLine, CheckCircle, Clock, Cloud, CloudCog,
  Container, Cpu, DollarSign, Eye, FileCheck, Gauge, GitBranch, KeyRound, Layers, Lock,
  PiggyBank, Radar, RefreshCw, ScanSearch, Search, Server, Settings, Shield, ShieldAlert,
  ShieldCheck, Siren, Terminal, Timer, TrendingDown, TrendingUp, Workflow, Wrench, Zap,
} from 'lucide-react';
import SEO from '../../components/common/SEO';
import ServiceHero from '../../components/services/ServiceHero';
import ServiceBenefits from '../../components/services/ServiceBenefits';
import ServiceSolutions from '../../components/services/ServiceSolutions';
import ServiceProcess from '../../components/services/ServiceProcess';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';
import RichText, { toPlainText } from '../../components/content/RichText';
import { SITE_URL, PUBLISHER, ratedProduct } from '../../data/schemaDefaults';
import '../Blog/NoidaLandingPage.css';
import './SolutionPage.css';

const ICONS = {
  Activity, AlarmClock, BellRing, Boxes, ChartLine, CheckCircle, Clock, Cloud, CloudCog,
  Container, Cpu, DollarSign, Eye, FileCheck, Gauge, GitBranch, KeyRound, Layers, Lock,
  PiggyBank, Radar, RefreshCw, ScanSearch, Search, Server, Settings, Shield, ShieldAlert,
  ShieldCheck, Siren, Terminal, Timer, TrendingDown, TrendingUp, Workflow, Wrench, Zap,
};

const icon = (name, size) => {
  const Icon = ICONS[name] || CheckCircle;
  return <Icon size={size} />;
};

export const buildSolutionSchemas = (page) => {
  const canonical = `${SITE_URL}${page.path}`;
  const image = `${SITE_URL}${page.image}`;
  const uspSummary = page.usps.map((u) => `${u.value} ${u.label}`).join(', ');

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: 'en-IN',
      primaryImageOfPage: { '@type': 'ImageObject', url: image, caption: page.ogImageAlt },
      publisher: PUBLISHER,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: 'Home', item: `${SITE_URL}/` },
        ...(page.breadcrumbParent
          ? [{ name: page.breadcrumbParent.name, item: `${SITE_URL}${page.breadcrumbParent.path}` }]
          : []),
        { name: page.title, item: canonical },
      ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: page.schemaService.name,
      serviceType: page.schemaService.serviceType,
      description: `${page.schemaService.description} Key highlights: ${uspSummary}.`,
      url: canonical,
      image,
      keywords: [page.primaryKeyword, ...page.secondaryKeywords].join(', '),
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      provider: PUBLISHER,
      brand: { '@type': 'Brand', name: 'XamOps' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${page.title} capabilities`,
        itemListElement: page.solutions.categories.map((c) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: c.title, description: c.items.join('; ') },
        })),
      },
    },
    ratedProduct({
      url: canonical,
      name: page.schemaService.name,
      description: `${page.schemaService.description} Key highlights: ${uspSummary}.`,
      image,
      brand: 'XamOps',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: page.faqs.items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: toPlainText(f.a) },
      })),
    },
  ];
};

const SolutionPage = ({ page }) => {
  const canonical = `${SITE_URL}${page.path}`;
  const { hero, overview, benefits, solutions, process, faqs, cta } = page;

  return (
    <>
      <SEO
        title={page.metaTitle}
        description={page.metaDescription}
        keywords={[page.primaryKeyword, ...page.secondaryKeywords].join(', ')}
        canonical={canonical}
        ogImage={`${SITE_URL}${page.image}`}
        ogImageAlt={page.ogImageAlt}
        schemas={buildSolutionSchemas(page)}
      />
      <main>
        <ServiceHero
          badge={hero.badge}
          title={hero.title}
          highlight={hero.highlight}
          subtitle={hero.subtitle}
          stats={hero.stats}
          accent={page.accent}
          ctaPrimary={hero.ctaPrimary}
          ctaSecondary={hero.ctaSecondary}
        />

        <section className="article section sol-overview">
          <div className="container article__wrapper">
            <div className="article__intro">
              <div className="article__intro-copy">
                <h2 className="sol-overview__title">{overview.heading}</h2>
                {overview.paragraphs.map((p, i) => (
                  <p key={i}><RichText text={p} /></p>
                ))}
              </div>
              <img
                src={page.image}
                alt={page.imageAlt}
                className="article__hero-img"
                width="1200"
                height="613"
              />
            </div>
            <div className="usp-grid sol-overview__usps">
              {page.usps.map((u, i) => (
                <div className="usp-card" key={i}>
                  <strong><span className="sol-overview__usp-value">{u.value}</span> {u.label}</strong>
                  <p>{u.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServiceBenefits
          label={benefits.label}
          title={benefits.title}
          subtitle={benefits.subtitle}
          items={benefits.items.map((b) => ({ ...b, icon: icon(b.icon, 22) }))}
          accent={page.accent}
        />
        <ServiceSolutions
          label={solutions.label}
          title={solutions.title}
          subtitle={solutions.subtitle}
          categories={solutions.categories.map((c) => ({ ...c, icon: icon(c.icon, 20) }))}
          accent={page.accent}
        />
        <ServiceProcess
          label={process.label}
          title={process.title}
          steps={process.steps.map((s) => ({ ...s, icon: icon(s.icon, 24) }))}
          accent={page.accent}
        />
        <ServiceFAQ
          label="FAQ"
          title={faqs.title}
          items={faqs.items.map((f) => ({ q: f.q, a: toPlainText(f.a) }))}
          accent={page.accent}
        />
        <ServiceCTA
          title={cta.title}
          highlight={cta.highlight}
          body={cta.body}
          ctaText={cta.ctaText}
          ctaTo="/contact"
          accent={page.accent}
          stats={cta.stats}
        />
      </main>
    </>
  );
};

export default SolutionPage;
