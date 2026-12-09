/**
 * Conteúdo do site em português (pt-PT). A versão inglesa está em `content.en.ts`:
 * quando mudares um texto aqui, atualiza-o também lá.
 * Edita aqui os textos; os componentes só tratam do layout.
 * Os campos marcados com TODO são placeholders por preencher.
 */
import type { SiteContent } from './types';
import ruiPhoto from '../assets/rui-photo.jpeg';

const LINKEDIN = 'https://www.linkedin.com/in/ruifilsilva';
const GITHUB = 'https://github.com/RuiFilipeSilva';
const EMAIL = 'ruifilsilvadev@gmail.com';
const CV = '/cv-rui-silva.pdf';

export const content: SiteContent = {
  seo: {
    lang: 'pt-PT',
    ogLocale: 'pt_PT',
    title: 'Rui Silva — Full-Stack Developer Node.js, NestJS & Nuxt | Porto',
    description:
      'Full-stack developer no Porto, com cerca de 5 anos em Node.js, NestJS, Redis e Nuxt. APIs escaláveis e sites rápidos, otimizados para Core Web Vitals.',
    ogImageAlt: 'Rui Silva, full-stack developer — com uma visualização de um trace distribuído',
  },

  person: {
    name: 'Rui Silva',
    jobTitle: 'Full-Stack Developer',
    email: EMAIL,
    locality: 'Matosinhos',
    region: 'Porto',
    country: 'PT',
    linkedin: LINKEDIN,
    github: GITHUB,
    cv: CV,
    knowsAbout: [
      'Node.js',
      'NestJS',
      'TypeScript',
      'Redis',
      'BullMQ',
      'MongoDB',
      'PostgreSQL',
      'Nuxt',
      'Vue.js',
      'CI/CD',
    ],
    alumniOf: [
      { name: 'ESMAD — Escola Superior de Media Artes e Design', url: 'https://www.esmad.ipp.pt' },
      { name: 'ISEP — Instituto Superior de Engenharia do Porto', url: 'https://www.isep.ipp.pt' },
    ],
    worksFor: { name: 'DevoTeam', url: 'https://www.devoteam.com' },
  },

  ui: {
    skipLink: 'Saltar para o conteúdo',
    homeLabel: 'Rui Silva — início',
    languageSwitch: { label: 'EN', hint: 'Read this site in English', locale: 'en' },
    openMenu: 'Abrir menu',
    mainNavLabel: 'Navegação principal',
    contact: { label: 'Contactar', href: '#contacto' },
    downloadCv: 'Descarregar CV',
    emailLabel: `Enviar email para ${EMAIL}`,
    techStripLabel: 'Tecnologias',
    projectsCarouselLabel: 'Projetos (desliza para ver mais)',
    mobileActionsLabel: 'Ações rápidas',
  },

  nav: [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Sobre', href: '#sobre' },
  ],

  hero: {
    id: 'topo',
    eyebrow: '$ whoami → Rui Silva · full-stack developer · Node.js / NestJS · Nuxt · Porto',
    title: 'Construo produtos web completos, da API ao último pixel.',
    lead: 'Cerca de 5 anos a construir APIs escaláveis em Node.js e NestJS, e sites em Nuxt otimizados para Core Web Vitals. Do primeiro pedido ao último byte.',
    primary: { label: 'Vamos falar →', href: '#contacto' },
    secondaryLabel: 'Descarregar CV',
  },

  trace: {
    ariaLabel: 'Visualização de um trace: o percurso de um pedido',
    title: 'trace · POST /projeto',
    status: '200 OK',
    spans: [
      { label: 'descoberta', depth: 0, offset: 0, width: 22, color: 'accent' },
      { label: 'arquitetura', depth: 1, offset: 18, width: 30, color: 'cyan' },
      { label: 'api design', depth: 2, offset: 28, width: 20, color: 'cyan' },
      { label: 'implementação', depth: 1, offset: 40, width: 46, color: 'accent' },
      { label: 'testes', depth: 2, offset: 56, width: 30, color: 'cyan' },
      { label: 'observabilidade', depth: 1, offset: 70, width: 24, color: 'cyan' },
      { label: 'deploy', depth: 1, offset: 90, width: 8, color: 'accent' },
    ],
    footer: 'span.attributes: {"cache":"redis", "fila":"bullmq", "resultado":"em produção"}',
  },

  tech: [
    'Node.js',
    'NestJS',
    'TypeScript',
    'Nuxt 3',
    'Vue 3',
    'Redis',
    'BullMQ',
    'MongoDB',
    'PostgreSQL',
    'CI/CD',
  ],

  servicesSection: { id: 'servicos', eyebrow: '01 / serviços', title: 'O que faço melhor' },
  services: [
    {
      icon: 'api',
      title: 'APIs & backend escalável',
      text: 'APIs RESTful em NestJS e Express, com dados bem modelados em MongoDB e PostgreSQL.',
    },
    {
      icon: 'performance',
      title: 'Performance de ponta a ponta',
      text: 'Cache com Redis e processamento assíncrono com BullMQ no backend; Core Web Vitals no frontend.',
    },
    {
      icon: 'frontend',
      title: 'Frontend com SSR/SSG',
      text: 'Sites em Nuxt 3 e Vue 3 com componentes reutilizáveis, prontos para SEO e entregues por CI/CD.',
    },
  ],

  projectsSection: {
    id: 'projetos',
    eyebrow: '02 / projetos',
    title: 'Trabalho em produção',
    githubLabel: 'GitHub ↗',
  },
  projects: [
    {
      title: 'Websites do setor automóvel',
      context: 'NiW · Grupo Salvador Caetano (via DevoTeam)',
      text: 'Sites com renderização SSR/SSG, componentes modulares e integração de conteúdo por APIs REST, com foco em Core Web Vitals.',
      tags: ['Nuxt 3', 'SSR/SSG', 'SCSS'],
      // Diagrama genérico (sem detalhes internos do cliente). Ajusta as peças se for preciso.
      diagram: {
        nodes: [
          { id: 'browser', label: 'browser', sub: 'LCP · CLS', x: 12, y: 88, w: 84, h: 50 },
          {
            id: 'nuxt',
            label: 'Nuxt 3',
            sub: 'SSR / SSG',
            x: 128,
            y: 72,
            w: 112,
            h: 82,
            tone: 'accent',
          },
          { id: 'api', label: 'API do CMS', sub: 'conteúdo', x: 280, y: 30, w: 108, h: 50 },
          { id: 'ci', label: 'CI/CD', sub: 'build + deploy', x: 280, y: 146, w: 108, h: 50 },
        ],
        edges: [
          { from: 'browser', to: 'nuxt' },
          { from: 'nuxt', to: 'api' },
          { from: 'nuxt', to: 'ci', dashed: true },
        ],
      },
      imageAlt:
        'Diagrama: o browser pede a página ao Nuxt 3, que a renderiza em SSR ou SSG com o conteúdo obtido da API REST do CMS; o build e o deploy são feitos por CI/CD.',
      imagePlaceholder: '[imagem / diagrama do projeto]',
    },
    {
      title: 'CMS focado em performance',
      context: 'NiW · Grupo Salvador Caetano (via DevoTeam)',
      text: 'Backend em NestJS com cache em Redis, tarefas em segundo plano com BullMQ e pipelines de CI/CD.',
      tags: ['NestJS', 'Redis', 'BullMQ', 'MongoDB'],
      // Diagrama genérico (sem detalhes internos). Ajusta as peças se for preciso.
      diagram: {
        nodes: [
          { id: 'client', label: 'sites', sub: 'Nuxt 3', x: 12, y: 88, w: 80, h: 50 },
          {
            id: 'nest',
            label: 'NestJS',
            sub: 'API REST',
            x: 122,
            y: 72,
            w: 108,
            h: 82,
            tone: 'accent',
          },
          { id: 'redis', label: 'Redis', sub: 'cache', x: 268, y: 14, w: 120, h: 50 },
          { id: 'bull', label: 'BullMQ', sub: 'filas · workers', x: 268, y: 88, w: 120, h: 50 },
          { id: 'db', label: 'MongoDB', sub: 'persistência', x: 268, y: 162, w: 120, h: 50 },
        ],
        edges: [
          { from: 'client', to: 'nest' },
          { from: 'nest', to: 'redis' },
          { from: 'nest', to: 'bull', dashed: true },
          { from: 'nest', to: 'db' },
        ],
      },
      imageAlt:
        'Diagrama: os sites em Nuxt 3 pedem o conteúdo à API REST em NestJS, que usa o Redis como cache, envia tarefas em segundo plano para filas BullMQ e guarda os dados em MongoDB.',
      imagePlaceholder: '[imagem / diagrama do projeto]',
    },
  ],

  experienceSection: {
    id: 'experiencia',
    eyebrow: '03 / experiência',
    title: 'O percurso, span a span',
  },
  experience: [
    {
      period: '01/2025 → agora',
      role: 'Backend Developer',
      org: 'DevoTeam · consultor na NiW, Grupo Salvador Caetano',
      current: true,
    },
    {
      period: '06/2024 → 12/2024',
      role: 'Frontend Developer',
      org: 'DevoTeam · consultor na NiW, Grupo Salvador Caetano',
    },
    { period: '01/2022 → 06/2024', role: 'Fullstack Developer', org: 'Searchmatters' },
    {
      period: 'formação',
      role: 'Pós-graduação em Segurança da Informação, Cibersegurança e Privacidade',
      org: 'ISEP · P.Porto, 2023–2024 · Licenciatura em Tecnologias e Sistemas de Informação para a Web, ESMAD, 2016–2019',
    },
  ],

  about: {
    id: 'sobre',
    eyebrow: '04 / sobre',
    title: 'Olá, sou o Rui.',
    text: 'Backend developer no Porto, focado em Node.js, NestJS e arquiteturas escaláveis. Venho do full-stack, por isso penso no sistema inteiro: da base de dados ao que o utilizador sente no browser. A pós-graduação em cibersegurança faz com que a segurança entre no desenho desde o início.',
    photo: ruiPhoto,
    photoAlt: 'Fotografia de Rui Silva',
    photoPlaceholder: '[a tua foto]',
    links: [
      { label: 'LinkedIn ↗', href: LINKEDIN, external: true },
      { label: 'GitHub ↗', href: GITHUB, external: true },
      { label: 'CV (PDF) ↗', href: CV },
    ],
  },

  contact: {
    id: 'contacto',
    title: 'Procuras alguém para a tua equipa backend?',
    // TODO(Rui): a tua disponibilidade real
    availability: '', //[A tua disponibilidade: ex. aberto a novos desafios · Porto, híbrido ou remoto],
    linkedinLabel: 'Falar no LinkedIn',
  },

  footer: { tagline: '' },
};
