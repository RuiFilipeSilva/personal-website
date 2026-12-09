// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * GitHub Pages
 * ------------
 * O repositório chama-se `personal-website`, por isso o site é servido em
 * https://ruifilipesilva.github.io/personal-website/ e precisa de `base`.
 *
 * - Se o repositório passar a chamar-se `RuiFilipeSilva.github.io`:
 *   remove `base` (fica servido na raiz).
 * - Domínio próprio (ex. ruisilva.dev):
 *   1. cria `public/CNAME` com uma única linha: `ruisilva.dev`
 *   2. muda `site` para `https://ruisilva.dev` e remove `base`
 *   3. configura o DNS (registos A/AAAA ou CNAME) como indica a documentação do GitHub Pages.
 *
 * Todos os links internos e assets usam `withBase()` (src/utils/url.ts),
 * por isso basta mudar estes dois valores.
 */
export default defineConfig({
  site: 'https://ruifilipesilva.github.io',
  base: '/personal-website',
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
