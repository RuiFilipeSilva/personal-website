/**
 * Site content in English. Mirrors `content.pt.ts`: when a text changes there,
 * update it here too. Shared facts (links, person, tech, diagram geometry) are
 * reused from the Portuguese file so they can't drift apart.
 */
import type { Diagram, DiagramNode, SiteContent } from './types';
import { content as pt } from './content.pt';

/** Same diagram (positions and links), with translated labels. */
function relabel(
  diagram: Diagram | undefined,
  labels: Record<string, Partial<Pick<DiagramNode, 'label' | 'sub'>>>,
): { diagram?: Diagram } {
  if (!diagram) return {};
  return {
    diagram: {
      ...diagram,
      nodes: diagram.nodes.map((node) => ({ ...node, ...labels[node.id] })),
    },
  };
}

const { person } = pt;
const [ptWebsites, ptCms] = pt.projects;

export const content: SiteContent = {
  seo: {
    lang: 'en',
    ogLocale: 'en_GB',
    title: 'Rui Silva — Full-Stack Developer Node.js, NestJS & Nuxt | Porto',
    description:
      'Full-stack developer in Porto with around 5 years of Node.js, NestJS, Redis and Nuxt. Scalable APIs and fast websites, optimised for Core Web Vitals.',
    ogImageAlt: 'Rui Silva, full-stack developer — with a distributed trace visualisation',
  },

  person,

  ui: {
    skipLink: 'Skip to content',
    homeLabel: 'Rui Silva — home',
    languageSwitch: { label: 'PT', hint: 'Ler este site em português', locale: 'pt' },
    openMenu: 'Open menu',
    mainNavLabel: 'Main navigation',
    contact: { label: 'Get in touch', href: '#contact' },
    downloadCv: 'Download CV',
    emailLabel: `Send an email to ${person.email}`,
    techStripLabel: 'Technologies',
    projectsCarouselLabel: 'Projects (swipe to see more)',
    mobileActionsLabel: 'Quick actions',
  },

  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
  ],

  hero: {
    id: 'top',
    eyebrow: '$ whoami → Rui Silva · full-stack developer · Node.js / NestJS · Nuxt · Porto',
    title: 'I build complete web products, from the API to the last pixel.',
    lead: 'Around 5 years building scalable APIs with Node.js and NestJS, and Nuxt websites optimised for Core Web Vitals. From the first request to the last byte.',
    primary: { label: 'Let’s talk →', href: '#contact' },
    secondaryLabel: 'Download CV',
  },

  trace: {
    ariaLabel: 'Trace visualisation: the journey of a request',
    title: 'trace · POST /project',
    status: '200 OK',
    spans: [
      { label: 'discovery', depth: 0, offset: 0, width: 22, color: 'accent' },
      { label: 'architecture', depth: 1, offset: 18, width: 30, color: 'cyan' },
      { label: 'api design', depth: 2, offset: 28, width: 20, color: 'cyan' },
      { label: 'implementation', depth: 1, offset: 40, width: 46, color: 'accent' },
      { label: 'testing', depth: 2, offset: 56, width: 30, color: 'cyan' },
      { label: 'observability', depth: 1, offset: 70, width: 24, color: 'cyan' },
      { label: 'deploy', depth: 1, offset: 90, width: 8, color: 'accent' },
    ],
    footer: 'span.attributes: {"cache":"redis", "queue":"bullmq", "result":"in production"}',
  },

  tech: pt.tech,

  servicesSection: { id: 'services', eyebrow: '01 / services', title: 'What I do best' },
  services: [
    {
      icon: 'api',
      title: 'APIs & scalable backend',
      text: 'RESTful APIs with NestJS and Express, backed by well-modelled data in MongoDB and PostgreSQL.',
    },
    {
      icon: 'performance',
      title: 'End-to-end performance',
      text: 'Redis caching and async processing with BullMQ on the backend; Core Web Vitals on the frontend.',
    },
    {
      icon: 'frontend',
      title: 'SSR/SSG frontend',
      text: 'Nuxt 3 and Vue 3 websites built from reusable components, SEO-ready and shipped through CI/CD.',
    },
  ],

  projectsSection: {
    id: 'projects',
    eyebrow: '02 / projects',
    title: 'Work in production',
    githubLabel: 'GitHub ↗',
  },
  projects: [
    {
      title: 'Automotive websites',
      context: 'NiW · Salvador Caetano Group (via DevoTeam)',
      text: 'Websites with SSR/SSG rendering, modular components and content delivered through REST APIs, with a focus on Core Web Vitals.',
      tags: ptWebsites?.tags ?? [],
      ...relabel(ptWebsites?.diagram, {
        api: { label: 'CMS API', sub: 'content' },
      }),
      imageAlt:
        'Diagram: the browser requests the page from Nuxt 3, which renders it with SSR or SSG using content from the CMS REST API; build and deploy run through CI/CD.',
      imagePlaceholder: '[project image / diagram]',
    },
    {
      title: 'Performance-focused CMS',
      context: 'NiW · Salvador Caetano Group (via DevoTeam)',
      text: 'NestJS backend with Redis caching, background jobs with BullMQ and CI/CD pipelines.',
      tags: ptCms?.tags ?? [],
      ...relabel(ptCms?.diagram, {
        client: { label: 'websites' },
        nest: { sub: 'REST API' },
        bull: { sub: 'queues · workers' },
        db: { sub: 'persistence' },
      }),
      imageAlt:
        'Diagram: the Nuxt 3 websites request content from the NestJS REST API, which uses Redis as a cache, sends background jobs to BullMQ queues and stores data in MongoDB.',
      imagePlaceholder: '[project image / diagram]',
    },
  ],

  experienceSection: {
    id: 'experience',
    eyebrow: '03 / experience',
    title: 'The journey, span by span',
  },
  experience: [
    {
      period: '01/2025 → now',
      role: 'Backend Developer',
      org: 'DevoTeam · consultant at NiW, Salvador Caetano Group',
      current: true,
    },
    {
      period: '06/2024 → 12/2024',
      role: 'Frontend Developer',
      org: 'DevoTeam · consultant at NiW, Salvador Caetano Group',
    },
    { period: '01/2022 → 06/2024', role: 'Fullstack Developer', org: 'Searchmatters' },
    {
      period: 'education',
      role: 'Postgraduate degree in Information Security, Cybersecurity and Privacy',
      org: 'ISEP · P.Porto, 2023–2024 · BSc in Web Information Technologies and Systems, ESMAD, 2016–2019',
    },
  ],

  about: {
    id: 'about',
    eyebrow: '04 / about',
    title: 'Hi, I’m Rui.',
    text: 'Backend developer in Porto, focused on Node.js, NestJS and scalable architectures. I come from full-stack work, so I think about the whole system: from the database to what the user feels in the browser. My postgraduate degree in cybersecurity means security is part of the design from day one.',
    ...(pt.about.photo ? { photo: pt.about.photo } : {}),
    photoAlt: 'Photo of Rui Silva',
    photoPlaceholder: '[your photo]',
    links: [
      { label: 'LinkedIn ↗', href: person.linkedin, external: true },
      { label: 'GitHub ↗', href: person.github, external: true },
      { label: 'CV (PDF) ↗', href: person.cv },
    ],
  },

  contact: {
    id: 'contact',
    title: 'Looking for someone to join your backend team?',
    // TODO(Rui): your availability, e.g. "Open to new challenges · Porto, hybrid or remote"
    availability: '',
    linkedinLabel: 'Message me on LinkedIn',
  },

  footer: { tagline: '' },
};
