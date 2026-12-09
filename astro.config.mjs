// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * GitHub Pages com domínio próprio
 * --------------------------------
 * Servido em https://ruifilsilva.com (ficheiro `public/CNAME`), na raiz do domínio,
 * por isso não há `base`. Sem domínio próprio, o site ficaria em
 * https://ruifilipesilva.github.io/personal-website/ e precisaria de `base: '/personal-website'`.
 *
 * Todos os links internos e assets usam `withBase()` (src/utils/url.ts).
 */
export default defineConfig({
  site: 'https://ruifilsilva.com',
  trailingSlash: 'ignore',
  output: 'static',
  build: {
    // Todo o CSS inline (~5 kB gzip): numa página única, poupa 2 pedidos que bloqueiam o render.
    // Com 'auto', as folhas acima de 4 kB ficavam em ficheiros externos.
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // A kitchensink é só para desenvolvimento: fica fora do sitemap.
      filter: (page) => !page.includes('/_kitchensink'),
    }),
  ],
});
