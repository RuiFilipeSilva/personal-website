# rui.silva — site pessoal

Site pessoal de página única do Rui Silva, full-stack developer (Node.js / NestJS / Nuxt).
Feito com [Astro](https://astro.build): HTML estático, zero JavaScript no cliente,
fontes self-hosted e sem pedidos a terceiros.

🔗 https://ruifilipesilva.github.io/personal-website/

## Requisitos

- Node.js **≥ 22.23.4** (é o mínimo do Astro 7.4.x; recomenda-se o Node 24 LTS)
- npm (o projeto usa `package-lock.json`)

## Correr o projeto

```bash
npm install
npm run dev       # servidor local em http://localhost:4321/personal-website/
npm run build     # gera o site estático em dist/
npm run preview   # serve o dist/ localmente
```

Outros scripts:

| Script                 | O que faz                                                      |
| ---------------------- | -------------------------------------------------------------- |
| `npm run check`        | `astro check`: tipos e diagnósticos dos `.astro`               |
| `npm run lint`         | ESLint                                                         |
| `npm run format`       | Prettier (com `prettier-plugin-astro`)                         |
| `npm run format:check` | Verifica a formatação sem alterar ficheiros                    |
| `npm run assets`       | Gera `og-image.png`, `apple-touch-icon.png` e `favicon-32.png` |

A página `/_kitchensink/` mostra todos os átomos e moléculas isolados. Tem `noindex` e fica fora do sitemap.

## Editar o conteúdo

**Todo o texto do site está em [`src/data/content.pt.ts`](src/data/content.pt.ts).**
Os componentes só tratam do layout: para mudar um serviço, um projeto ou uma experiência, edita esse ficheiro.
Os tipos estão em [`src/data/types.ts`](src/data/types.ts), por isso o editor e o `npm run check` avisam se faltar algum campo.

- **Diagramas dos projetos:** cada projeto tem um campo `diagram` com nós (`label`, `sub`, posição e tamanho
  num viewBox 400×225) e ligações (`from` → `to`, `dashed` para fluxos assíncronos). É desenhado em SVG inline
  pelo atom `ArchDiagram`, com as cores e fontes do site.
- **Imagens (opcional) e foto:** coloca o ficheiro em `src/assets/`, importa-o no topo de `content.pt.ts`
  (`import automovel from '../assets/automovel.png';`) e define `image: automovel` no projeto
  (ou `photo: …` em `about`). O `astro:assets` gera AVIF/WebP com dimensões explícitas e lazy loading.
  Num projeto, a imagem tem prioridade sobre o diagrama.
- **CV:** substitui `public/cv-rui-silva.pdf`.
- **OG image:** edita `scripts/og/og-image.html` e corre `npm run assets` (precisa do Chrome ou do Edge instalados).

### Versão em inglês

O site está em português (`/`) e em inglês (`/en/`). Os textos em inglês estão em
[`src/data/content.en.ts`](src/data/content.en.ts): **quando mudares um texto em `content.pt.ts`, atualiza-o também lá.**
Os dados partilhados (links, email, CV, tecnologias, foto e a geometria dos diagramas) vêm do ficheiro português,
por isso só se editam num sítio.

- O seletor de língua (EN/PT) fica no header; é um link simples, sem JavaScript.
- Cada página tem o seu canonical, `hreflang` (`pt-PT`, `en` e `x-default` → português) e `og:locale`.
- A composição da página está em `src/layouts/HomePage.astro`; `src/pages/index.astro` e `src/pages/en/index.astro` só escolhem a língua.
- Para outra língua: cria `content.<locale>.ts`, regista-o em `src/data/index.ts` (`locales` e `localeMeta`)
  e cria `src/pages/<locale>/index.astro`.

## Estrutura

```
src/
├─ components/
│  ├─ atoms/       Button · Tag · Eyebrow · SpanBar · Icon (+ icons.ts) · Logo · ArchDiagram
│  ├─ molecules/   TraceRow · SectionHeading · ServiceCard · ProjectCard · ExperienceItem · NavLinks
│  └─ organisms/   SiteHeader · Hero · TracePanel · TechStrip · ServicesGrid · ProjectsSection
│                  · ExperienceList · AboutSection · ContactCTA · SiteFooter · MobileActionBar
├─ layouts/        BaseLayout.astro   ← <head>, SEO, JSON-LD, fontes, skip link
│                  HomePage.astro     ← composição da página (comum às duas línguas)
├─ data/           conteúdo tipado (content.pt.ts, content.en.ts) e tipos
├─ styles/         tokens.css · reset.css · global.css · fonts.ts
├─ utils/          url.ts             ← withBase() para links internos e assets
└─ pages/          index.astro · en/index.astro · [kitchensink].astro
public/            favicon.svg · favicon-32.png · apple-touch-icon.png · og-image.png · robots.txt · cv-rui-silva.pdf
scripts/           generate-assets.mjs · og/og-image.html
```

Regras de importação: os **átomos** não importam componentes, as **moléculas** só importam átomos,
os **organismos** importam moléculas e átomos, e o `index.astro` só importa organismos e o layout.

## Deploy (GitHub Pages)

1. No GitHub: **Settings → Pages → Source: GitHub Actions**.
2. Cada push para `main` corre o [`deploy.yml`](.github/workflows/deploy.yml) (`withastro/action` + `actions/deploy-pages`).
   Também se pode lançar à mão em **Actions → Deploy → Run workflow**.
3. Cada PR corre o [`ci.yml`](.github/workflows/ci.yml): `astro check`, ESLint, Prettier, build e um limite de 5 kB gzip para o JS no cliente.

O repositório chama-se `personal-website`, por isso o `astro.config.mjs` usa `base: '/personal-website'`.
Se o repositório passar a ser `RuiFilipeSilva.github.io`, ou se usares um domínio próprio (ficheiro `public/CNAME`),
segue o comentário no topo do [`astro.config.mjs`](astro.config.mjs) e atualiza o URL do sitemap no `public/robots.txt`.

## TODOs por preencher

Os placeholders aparecem no site entre `[parênteses retos]` e estão marcados com `TODO(Rui)` no código:

- [ ] **Disponibilidade no bloco de contacto** (`contact.availability`)
