/**
 * Tipos do conteúdo do site. Todo o texto visível vive em `src/data/`,
 * nunca nos componentes. Para uma versão noutra língua, cria um ficheiro
 * `content.<locale>.ts` que exporte um `SiteContent` e regista-o em `index.ts`.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/atoms/icons';

export type Locale = 'pt' | 'en';

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface Seo {
  /** <html lang> */
  lang: string;
  /** og:locale */
  ogLocale: string;
  title: string;
  /** 150–160 caracteres */
  description: string;
  ogImageAlt: string;
}

export interface Person {
  name: string;
  jobTitle: string;
  email: string;
  locality: string;
  region: string;
  country: string;
  linkedin: string;
  github: string;
  /** Caminho em `public/` */
  cv: string;
  knowsAbout: string[];
  alumniOf: { name: string; url?: string }[];
  worksFor: { name: string; url?: string };
}

export interface LanguageSwitch {
  /** Texto visível (ex. "EN"). */
  label: string;
  /** Complemento só para leitores de ecrã, lido a seguir ao label (ex. "Read this site in English"). */
  hint: string;
  /** Locale de destino. */
  locale: Locale;
}

export interface Ui {
  skipLink: string;
  /** Nome acessível do logo (link para o topo). */
  homeLabel: string;
  languageSwitch: LanguageSwitch;
  openMenu: string;
  mainNavLabel: string;
  contact: Link;
  downloadCv: string;
  emailLabel: string;
  techStripLabel: string;
  projectsCarouselLabel: string;
  mobileActionsLabel: string;
}

export interface Hero {
  /** id da secção (alvo do link do logo). */
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  primary: Link;
  secondaryLabel: string;
}

export interface TraceSpan {
  label: string;
  /** 0 = raiz, 1 = filho, 2 = neto… */
  depth: number;
  /** % da largura da pista */
  offset: number;
  /** % da largura da pista */
  width: number;
  color: 'accent' | 'cyan';
}

export interface Trace {
  ariaLabel: string;
  title: string;
  status: string;
  spans: TraceSpan[];
  footer: string;
}

export interface SectionMeta {
  id: string;
  eyebrow: string;
  title: string;
}

export interface Service {
  icon: IconName;
  title: string;
  text: string;
}

/** Nó de um diagrama de arquitetura. Coordenadas no viewBox 400×225 (16:9). */
export interface DiagramNode {
  id: string;
  label: string;
  /** Linha secundária, em mono. */
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** `accent` destaca a peça principal. */
  tone?: 'default' | 'accent';
}

export interface DiagramEdge {
  from: string;
  to: string;
  /** Linha tracejada (ex. fluxo assíncrono). */
  dashed?: boolean;
}

export interface Diagram {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Project {
  title: string;
  context: string;
  text: string;
  tags: string[];
  /** Métrica de resultado (opcional; mostrada em mono, na cor de acento). */
  metric?: string;
  /** Imagem em `src/assets/` (otimizada por astro:assets). Tem prioridade sobre o diagrama. */
  image?: ImageMetadata;
  /** Diagrama de arquitetura desenhado em SVG. Sem imagem nem diagrama, mostra o placeholder. */
  diagram?: Diagram;
  /** Texto alternativo da imagem ou do diagrama. */
  imageAlt: string;
  imagePlaceholder: string;
}

export interface Experience {
  period: string;
  role: string;
  org: string;
  current?: boolean;
}

export interface About extends SectionMeta {
  text: string;
  photo?: ImageMetadata;
  photoAlt: string;
  photoPlaceholder: string;
  links: Link[];
}

export interface Contact {
  id: string;
  title: string;
  availability: string;
  linkedinLabel: string;
}

export interface SiteContent {
  seo: Seo;
  person: Person;
  ui: Ui;
  nav: Link[];
  hero: Hero;
  trace: Trace;
  tech: string[];
  servicesSection: SectionMeta;
  services: Service[];
  projectsSection: SectionMeta & { githubLabel: string };
  projects: Project[];
  experienceSection: SectionMeta;
  experience: Experience[];
  about: About;
  contact: Contact;
  footer: { tagline: string };
}
