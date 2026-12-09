/**
 * Fontes self-hosted via Fontsource — só os subsets latin e latin-ext.
 *
 * Os ficheiros são importados com `?url`, por isso o Vite copia-os para o build
 * com hash no nome (cache imutável) e nós geramos as regras @font-face à mão:
 * assim controlamos os subsets, o `font-display` e o preload.
 *
 * As famílias "Fallback" usam uma fonte do sistema com métricas ajustadas para
 * ocupar o mesmo espaço que a fonte web e evitar layout shift (CLS) na troca.
 * Valores calculados com @capsizecss/unpack a partir dos próprios woff2
 * (size-adjust = largura média da fonte / largura média do fallback).
 */
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
import interLatinExt from '@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2?url';
import groteskLatin from '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2?url';
import groteskLatinExt from '@fontsource-variable/space-grotesk/files/space-grotesk-latin-ext-wght-normal.woff2?url';
import monoLatin from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url';
import monoLatinExt from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-ext-wght-normal.woff2?url';

const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

interface Face {
  family: string;
  weight: string;
  latin: string;
  latinExt: string;
}

const faces: Face[] = [
  { family: 'Inter Variable', weight: '100 900', latin: interLatin, latinExt: interLatinExt },
  {
    family: 'Space Grotesk Variable',
    weight: '300 700',
    latin: groteskLatin,
    latinExt: groteskLatinExt,
  },
  {
    family: 'JetBrains Mono Variable',
    weight: '100 800',
    latin: monoLatin,
    latinExt: monoLatinExt,
  },
];

const face = (family: string, weight: string, src: string, range: string) =>
  `@font-face{font-family:'${family}';font-style:normal;font-display:swap;font-weight:${weight};src:url(${src}) format('woff2-variations'),url(${src}) format('woff2');unicode-range:${range}}`;

const fallbacks = [
  `@font-face{font-family:'Inter Fallback';src:local('Arial'),local('Helvetica Neue'),local('Helvetica');size-adjust:108.19%;ascent-override:89.54%;descent-override:22.3%;line-gap-override:0%}`,
  `@font-face{font-family:'Space Grotesk Fallback';src:local('Arial'),local('Helvetica Neue'),local('Helvetica');size-adjust:110.56%;ascent-override:89%;descent-override:26.41%;line-gap-override:0%}`,
  `@font-face{font-family:'JetBrains Mono Fallback';src:local('Courier New'),local('Courier');size-adjust:99.98%;ascent-override:102.02%;descent-override:30%;line-gap-override:0%}`,
];

export const fontFaceCss = [
  ...faces.flatMap((f) => [
    face(f.family, f.weight, f.latin, LATIN),
    face(f.family, f.weight, f.latinExt, LATIN_EXT),
  ]),
  ...fallbacks,
].join('');

/** Só a fonte do H1 (Space Grotesk, subset latin) leva preload. */
export const preloadFont = groteskLatin;
