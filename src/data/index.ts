import type { Locale, SiteContent } from './types';
import { content as pt } from './content.pt';
import { content as en } from './content.en';

export type { Locale, SiteContent } from './types';

export const defaultLocale: Locale = 'pt';

/**
 * Locales publicados. Para acrescentar outra língua:
 * 1. cria `content.<locale>.ts` com um `SiteContent`;
 * 2. regista-o em `locales` e em `localeMeta`;
 * 3. cria `src/pages/<locale>/index.astro` (igual a `src/pages/en/index.astro`).
 * O BaseLayout gera os `hreflang` e o `og:locale:alternate` a partir de `localeMeta`.
 */
const locales: Record<Locale, SiteContent> = { pt, en };

export interface LocaleMeta {
  /** Caminho da página, relativo ao `base`. */
  path: string;
  /** Valor de `hreflang`. */
  hreflang: string;
  /** Valor de `og:locale`. */
  ogLocale: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  pt: { path: '/', hreflang: 'pt-PT', ogLocale: 'pt_PT' },
  en: { path: '/en/', hreflang: 'en', ogLocale: 'en_GB' },
};

export function getContent(locale: Locale = defaultLocale): SiteContent {
  return locales[locale];
}
