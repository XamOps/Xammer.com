/* Solution page #5 — Primary keyword: "cloud monitoring and reliability" */
const page = {
  slug: 'cloud-monitoring-and-reliability',
  path: '/solutions/cloud-monitoring-and-reliability',
  title: 'Cloud Monitoring and Reliability',
  primaryKeyword: 'cloud monitoring and reliability',
  secondaryKeywords: [
    'reduce MTTR with automation',
    'automated root cause analysis',
    'incident management automation services',
    '24x7 site reliability engineering',
  ],
  metaTitle: 'Cloud Monitoring and Reliability | 24x7 SRE, 99.9% Uptime',
  metaDescription:
    'Cloud monitoring and reliability by XamOps: 24x7 SRE, 15-minute P1 response, 99.9% uptime, 180+ certified engineers and a 4.9/5 rating from 1,359 reviews.',
  ogImageAlt: 'Cloud monitoring and reliability by Xammer XamOps - 24x7 SRE with 15-minute P1 response and 99.9% uptime',
  image: '/images/solutions/cloud-monitoring-and-reliability.jpg',
  imageAlt: 'Cloud monitoring and reliability dashboard with uptime, alerts and incident response metrics',
  accent: 'green',
  breadcrumbParent: { name: 'XamOps', path: '/products/xamops' },

  usps: [
    { value: '24x7', label: 'SRE coverage', desc: 'Engineers on call around the clock for your production systems.' },
    { value: '15-min', label: 'P1 response', desc: 'Production-down incidents get a response within 15 minutes, P2 within 30.' },
    { value: '99.9%', label: 'uptime focus', desc: 'SLOs and error budgets that keep reliability measurable.' },
    { value: '180+', label: 'certified engineers', desc: 'Cloud, Kubernetes and observability specialists.' },
    { value: '1,000+', label: 'projects delivered', desc: 'Operations experience across 500+ enterprise clients.' },
  ],

  hero: {
    badge: 'XamOps SRE & Observability',
    title: 'Cloud Monitoring and Reliability —',
    highlight: 'Find Issues Before Your Users Do',
    subtitle:
      'XamOps gives you full-stack observability and a 24x7 SRE team. Xammer engineers set up metrics, logs and traces, respond to P1 incidents within 15 minutes and drive reliability improvements through blameless post-incident reviews.',
    stats: [
      { value: 99.9, suffix: '%', decimals: 1, label: 'Uptime Focus', color: 'green' },
      { value: 15, suffix: ' min', label: 'P1 Response', color: 'blue' },
      { value: 24, suffix: 'x7', label: 'SRE Coverage', color: 'teal' },
      { value: 180, suffix: '+', label: 'Certified Engineers', color: 'violet' },
    ],
    ctaPrimary: { text: 'Get a Free Reliability Review', to: '/contact' },
    ctaSecondary: { text: 'Talk to an SRE Expert', to: '/contact' },
  },

  overview: {
    heading: 'Cloud Monitoring and Reliability Run by a 24x7 SRE Team',
    paragraphs: [
      'Dashboards alone do not keep systems online. Real cloud monitoring and reliability needs the right signals, alerts that mean something, and engineers ready to act at any hour. XamOps brings all three together as a managed service delivered by Xammer engineers.',
      'We deploy and operate Prometheus, Grafana, ELK or OpenSearch, Jaeger and managed tools such as Datadog or New Relic, then connect them to on-call runbooks. Correlated metrics, logs and traces support automated root cause analysis, so responders reach the failing component faster and reduce MTTR with automation instead of manual log searching.',
      'Our 24x7 site reliability engineering team handles P1 incidents within 15 minutes and P2 within 30, and every major incident ends with a blameless review that turns lessons into fixes. Learn the techniques in [how to reduce MTTR in DevOps](/blog/how-to-reduce-mttr-in-devops), review common [cloud monitoring challenges](/blog/cloud-monitoring-challenges), or see the full [XamOps service](/products/xamops).',
    ],
  },

  benefits: {
    label: 'Why It Matters',
    title: 'What Managed Cloud Monitoring and Reliability Delivers',
    subtitle: 'Fewer outages, faster recovery and reliability you can measure against clear SLOs.',
    items: [
      { icon: 'Eye', color: 'green', title: 'Full-Stack Observability', desc: 'Metrics, logs and traces unified across cloud, Kubernetes and applications, so every incident starts with context.' },
      { icon: 'Siren', color: 'red', title: '15-Minute P1 Response', desc: 'Our 24x7 site reliability engineering team responds to production-down incidents within 15 minutes.' },
      { icon: 'Timer', color: 'blue', title: 'Faster Recovery', desc: 'Runbooks, automated checks and correlated telemetry help reduce MTTR with automation rather than guesswork.' },
      { icon: 'ScanSearch', color: 'teal', title: 'Root Cause in Minutes', desc: 'Distributed tracing and log correlation support automated root cause analysis across microservices.' },
      { icon: 'BellRing', color: 'orange', title: 'Alerts That Matter', desc: 'Noise is reduced with SLO-based alerting, so on-call engineers act on real problems instead of false alarms.' },
      { icon: 'Gauge', color: 'violet', title: 'SLOs and Error Budgets', desc: 'Reliability targets are defined, tracked and reviewed with your team every month.' },
    ],
  },

  solutions: {
    label: 'What’s Included',
    title: 'Incident Management Automation Services and Observability',
    subtitle: 'Everything required for dependable cloud operations, delivered by Xammer engineers through XamOps.',
    categories: [
      {
        icon: 'Activity', color: 'green', title: 'Monitoring and Metrics',
        items: ['Prometheus and Grafana deployment', 'CloudWatch, Azure Monitor and Cloud Monitoring dashboards', 'Kubernetes cluster and pod monitoring', 'Synthetic and uptime checks', 'Capacity and saturation tracking'],
      },
      {
        icon: 'Search', color: 'blue', title: 'Logs and Tracing',
        items: ['ELK or OpenSearch centralized logging', 'Distributed tracing with Jaeger or Tempo', 'Datadog and New Relic integration', 'Log and trace correlation', 'Automated root cause analysis workflows'],
      },
      {
        icon: 'Siren', color: 'red', title: 'Incident Response',
        items: ['24x7 site reliability engineering on call', '15-minute P1 and 30-minute P2 response', 'Incident management automation services', 'PagerDuty and OpsGenie integration', 'Blameless post-incident reviews'],
      },
      {
        icon: 'Gauge', color: 'teal', title: 'Reliability Engineering',
        items: ['SLO and error budget design', 'High availability architecture reviews', 'Auto-healing and auto-scaling setup', 'Backup and disaster recovery testing', 'Reliability improvement sprints'],
      },
      {
        icon: 'Workflow', color: 'violet', title: 'Runbook Automation',
        items: ['Automated diagnostics on alert', 'Self-healing restart and failover steps', 'Runbooks linked to every alert', 'Change and deployment correlation', 'On-call handover documentation'],
      },
    ],
  },

  process: {
    label: 'How We Work',
    title: 'How We Improve Cloud Monitoring and Reliability',
    steps: [
      { icon: 'Search', title: 'Reliability Assessment', desc: 'We review current monitoring, alert quality, incident history and MTTR to find the biggest reliability gaps.', sub: 'Week 1' },
      { icon: 'Settings', title: 'Observability Setup', desc: 'Metrics, logs, traces and SLO-based alerts are deployed and connected to runbooks.', sub: 'Weeks 2–4' },
      { icon: 'Siren', title: 'On-Call Handover', desc: 'Our SRE team takes over 24x7 on-call with incident management automation services and agreed response times.', sub: 'Week 5' },
      { icon: 'RefreshCw', title: 'Continuous Improvement', desc: 'Post-incident reviews and monthly SLO reports drive fixes that prevent repeat incidents.', sub: 'Ongoing' },
    ],
  },

  faqs: {
    title: 'Frequently Asked Questions — Cloud Monitoring and Reliability',
    items: [
      { q: 'What does the XamOps cloud monitoring and reliability service include?', a: 'It includes observability setup and management, SLO-based alerting, runbooks, 24x7 on-call SRE coverage, incident response with defined response times and blameless post-incident reviews.' },
      { q: 'How fast do you respond to incidents?', a: 'Our 24x7 site reliability engineering team responds to P1 incidents (production down) within 15 minutes and P2 incidents (significant degradation) within 30 minutes.' },
      { q: 'How do you reduce MTTR with automation?', a: 'We reduce MTTR with automation by linking every alert to a runbook, running automated diagnostics, correlating deployments with errors and enabling self-healing steps such as restarts and failover.' },
      { q: 'Do you provide automated root cause analysis?', a: 'We build automated root cause analysis workflows using correlated metrics, logs and distributed traces, so responders see the failing service and the related change immediately.' },
      { q: 'Can you work with our existing monitoring tools?', a: 'Yes. We work with Prometheus, Grafana, ELK, OpenSearch, Datadog, New Relic and native cloud monitoring, and integrate with PagerDuty or OpsGenie for alert routing.' },
    ],
  },

  cta: {
    title: 'Ready for Fewer Outages and',
    highlight: 'Faster Recovery?',
    body: 'Get a free reliability review from Xammer’s SRE team. We will assess your monitoring, alerting and incident process and show where downtime and MTTR can be reduced.',
    ctaText: 'Get My Free Reliability Review',
    stats: [
      { value: '15 min', label: 'P1 Response' },
      { value: '99.9%', label: 'Uptime Focus' },
      { value: '24x7', label: 'SRE Coverage' },
    ],
  },

  schemaService: {
    name: 'XamOps Cloud Monitoring and Reliability by Xammer',
    serviceType: 'Cloud monitoring and site reliability engineering',
    description:
      'Xammer delivers cloud monitoring and reliability through XamOps, including full-stack observability, SLO-based alerting, automated root cause analysis workflows, runbook automation and 24x7 SRE with 15-minute P1 response.',
  },
};

export default page;
