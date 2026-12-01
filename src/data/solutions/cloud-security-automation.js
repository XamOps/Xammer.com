/* Solution page #6 — Primary keyword: "cloud security automation" */
const page = {
  slug: 'cloud-security-automation',
  path: '/solutions/cloud-security-automation',
  title: 'Cloud Security Automation',
  primaryKeyword: 'cloud security automation',
  secondaryKeywords: [
    'cloud configuration drift detection',
    'cloud security misconfiguration risks',
    'IAM permission management best practices',
    'automated compliance monitoring for SOC 2',
  ],
  metaTitle: 'Cloud Security Automation | DevSecOps, 24x7 SRE | XamOps',
  metaDescription:
    'Cloud security automation by XamOps: drift detection, DevSecOps pipelines, SOC 2 and ISO 27001 checks, 24x7 SRE, 180+ engineers and 4.9/5 from 1,359 reviews.',
  ogImageAlt: 'Cloud security automation by Xammer XamOps - drift detection, DevSecOps and SOC 2 compliance monitoring',
  image: '/images/solutions/cloud-security-automation.jpg',
  imageAlt: 'Cloud security automation shield protecting AWS, Azure and Google Cloud infrastructure',
  accent: 'teal',
  breadcrumbParent: { name: 'XamOps', path: '/products/xamops' },

  usps: [
    { value: '5', label: 'pipeline security gates', desc: 'SAST, dependency, container, secrets and policy checks on every change.' },
    { value: '2', label: 'compliance frameworks', desc: 'Automated evidence and checks aligned to SOC 2 and ISO 27001.' },
    { value: '24x7', label: 'SRE coverage', desc: 'Security-relevant alerts are reviewed and acted on around the clock.' },
    { value: '180+', label: 'certified engineers', desc: 'Cloud, DevSecOps and infrastructure as code specialists.' },
    { value: '1,000+', label: 'projects delivered', desc: 'Experience across 500+ enterprise clients and 4 major clouds.' },
  ],

  hero: {
    badge: 'XamOps DevSecOps',
    title: 'Cloud Security Automation —',
    highlight: 'Catch Misconfigurations Before They Ship',
    subtitle:
      'XamOps builds security into your pipelines and infrastructure as code. Xammer engineers automate drift detection, policy checks, secrets scanning and compliance evidence, so your cloud stays secure as it changes every day.',
    stats: [
      { value: 5, suffix: '', label: 'Pipeline Security Gates', color: 'teal' },
      { value: 24, suffix: 'x7', label: 'SRE Coverage', color: 'blue' },
      { value: 180, suffix: '+', label: 'Certified Engineers', color: 'violet' },
      { value: 1000, suffix: '+', label: 'Projects Delivered', color: 'green' },
    ],
    ctaPrimary: { text: 'Get a Free Security Review', to: '/contact' },
    ctaSecondary: { text: 'Talk to a DevSecOps Expert', to: '/contact' },
  },

  overview: {
    heading: 'Why Cloud Security Automation Beats Manual Reviews',
    paragraphs: [
      'Most cloud breaches start with a simple mistake: a public storage bucket, an open port, an over-permissive role or a secret committed to Git. Manual reviews cannot keep up with hundreds of changes a week. Cloud security automation checks every change against policy before it reaches production.',
      'Through [XamOps](/products/xamops), Xammer engineers manage your infrastructure as code in Terraform, Pulumi or Ansible and run cloud configuration drift detection with automated remediation, so manual console changes are spotted and corrected. Policy as code with OPA and Checkov blocks the most common cloud security misconfiguration risks before deployment.',
      'We also apply IAM permission management best practices such as least privilege and regular access reviews, and set up automated compliance monitoring for SOC 2 and ISO 27001. Read our guides on [cloud security misconfiguration risks](/blog/cloud-security-misconfiguration-risks) and [how to detect cloud configuration drift](/blog/how-to-detect-cloud-configuration-drift) to see the approach in detail.',
    ],
  },

  benefits: {
    label: 'Why It Matters',
    title: 'What Managed Cloud Security Automation Delivers',
    subtitle: 'Security that moves at the speed of your deployments, with evidence auditors can trust.',
    items: [
      { icon: 'ShieldCheck', color: 'teal', title: 'Policy as Code', desc: 'OPA and Checkov rules stop public buckets, open ports and unencrypted storage before infrastructure changes are applied.' },
      { icon: 'Radar', color: 'blue', title: 'Drift Detection and Remediation', desc: 'Cloud configuration drift detection compares live resources with Terraform state and restores the approved configuration.' },
      { icon: 'Bug', color: 'red', title: 'DevSecOps Pipelines', desc: 'SAST, dependency scanning and container scanning with Trivy or Snyk run on every build.' },
      { icon: 'KeyRound', color: 'violet', title: 'Secrets and Access Control', desc: 'Secrets detection plus IAM permission management best practices reduce the blast radius of any leaked credential.' },
      { icon: 'FileCheck', color: 'green', title: 'Compliance Evidence', desc: 'Automated compliance monitoring for SOC 2 and ISO 27001 keeps controls and evidence current between audits.' },
      { icon: 'ShieldAlert', color: 'orange', title: 'Risk Visibility', desc: 'Cloud security misconfiguration risks are reported by severity and owner, so the most dangerous issues are fixed first.' },
    ],
  },

  solutions: {
    label: 'What’s Included',
    title: 'Cloud Security Automation Services — Complete Coverage',
    subtitle: 'DevSecOps, infrastructure as code security and compliance automation, operated by Xammer engineers.',
    categories: [
      {
        icon: 'Bug', color: 'red', title: 'Pipeline Security',
        items: ['SAST with SonarQube or Semgrep', 'Dependency vulnerability scanning', 'Container scanning with Trivy and Snyk', 'Secrets detection with GitLeaks and TruffleHog', 'Security gates that block risky releases'],
      },
      {
        icon: 'Settings', color: 'blue', title: 'Infrastructure as Code Security',
        items: ['Terraform, Pulumi and Ansible modules with secure defaults', 'Policy as code with OPA and Checkov', 'Cloud configuration drift detection', 'Automated drift remediation', 'Peer-reviewed infrastructure changes'],
      },
      {
        icon: 'KeyRound', color: 'violet', title: 'Identity and Access',
        items: ['IAM permission management best practices', 'Least-privilege role design', 'Access reviews and unused permission clean-up', 'Secrets management with Vault or cloud-native stores', 'MFA and break-glass procedures'],
      },
      {
        icon: 'FileCheck', color: 'green', title: 'Compliance Automation',
        items: ['Automated compliance monitoring for SOC 2', 'ISO 27001 control mapping', 'Continuous evidence collection', 'Audit-ready reports', 'Remediation tracking by owner'],
      },
      {
        icon: 'Eye', color: 'teal', title: 'Monitoring and Response',
        items: ['Security alerts in your observability stack', '24x7 SRE review and escalation', 'Misconfiguration trend reporting', 'Post-incident reviews', 'Quarterly security posture reviews'],
      },
    ],
  },

  process: {
    label: 'How We Work',
    title: 'How We Roll Out Cloud Security Automation',
    steps: [
      { icon: 'Search', title: 'Security Assessment', desc: 'We review cloud accounts, IAM, pipelines and infrastructure code to rank your cloud security misconfiguration risks.', sub: 'Week 1' },
      { icon: 'FileCheck', title: 'Policy Design', desc: 'Guardrails, policy as code rules and compliance mappings are agreed with your team.', sub: 'Week 2' },
      { icon: 'ShieldCheck', title: 'Automate and Enforce', desc: 'Security gates, drift detection and secrets scanning are added to pipelines without slowing delivery.', sub: 'Weeks 3–6' },
      { icon: 'RefreshCw', title: 'Operate and Improve', desc: 'XamOps monitors posture 24x7, remediates drift and keeps compliance evidence up to date.', sub: 'Ongoing' },
    ],
  },

  faqs: {
    title: 'Frequently Asked Questions — Cloud Security Automation',
    items: [
      { q: 'What is cloud security automation?', a: 'It is the use of policy as code, pipeline security scans, drift detection and automated compliance checks to find and prevent security issues continuously, instead of relying on periodic manual reviews.' },
      { q: 'How does cloud configuration drift detection work?', a: 'Cloud configuration drift detection compares live cloud resources with the approved infrastructure as code. Differences are flagged and, where safe, automatically remediated back to the approved configuration.' },
      { q: 'Which cloud security misconfiguration risks do you check for?', a: 'We check common cloud security misconfiguration risks such as public storage buckets, open security group ports, unencrypted data, over-permissive IAM roles, exposed secrets and disabled logging.' },
      { q: 'Do you help with IAM permission management best practices?', a: 'Yes. We apply IAM permission management best practices including least-privilege roles, removal of unused permissions, regular access reviews and secure secrets handling.' },
      { q: 'Can you provide automated compliance monitoring for SOC 2?', a: 'We set up automated compliance monitoring for SOC 2 and ISO 27001 that maps controls to automated checks and keeps evidence current. Certification itself is granted by your auditor.' },
    ],
  },

  cta: {
    title: 'Ready to Make Security',
    highlight: 'Automatic?',
    body: 'Get a free cloud security review from Xammer’s DevSecOps engineers. We will identify your highest-risk misconfigurations and show how to prevent them automatically.',
    ctaText: 'Get My Free Security Review',
    stats: [
      { value: '5', label: 'Security Gates' },
      { value: '180+', label: 'Certified Engineers' },
      { value: '24x7', label: 'SRE Coverage' },
    ],
  },

  schemaService: {
    name: 'XamOps Cloud Security Automation by Xammer',
    serviceType: 'Cloud security automation and DevSecOps',
    description:
      'Xammer delivers cloud security automation through XamOps, including DevSecOps pipeline scanning, policy as code, configuration drift detection and remediation, IAM hardening and automated SOC 2 and ISO 27001 compliance monitoring.',
  },
};

export default page;
