/**
 * Junta um caminho interno ao `base` do site (ex. `/personal-website`).
 * Usa-se em todos os links internos e assets de `public/`, para que o site
 * funcione tanto num subcaminho do GitHub Pages como na raiz de um domínio.
 * Âncoras (`#x`), URLs absolutos e `mailto:` passam sem alterações.
 */
export function withBase(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}

/** URL absoluto (para canonical, Open Graph e JSON-LD). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) return withBase(path);
  return new URL(withBase(path), site).href;
}
