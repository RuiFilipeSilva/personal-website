/**
 * Mapa de ícones do atom Icon.astro. Cada ícone é um conjunto de paths SVG
 * de traço, num viewBox 24×24, desenhados com `stroke="currentColor"`.
 */
export const icons = {
  api: '<path d="M4 7h16M4 12h10M4 17h7"/>',
  performance: '<path d="M4 18l5-6 4 3 7-9"/>',
  frontend: '<path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
} as const;

export type IconName = keyof typeof icons;
