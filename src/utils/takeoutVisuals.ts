export type TakeoutCuisineVisual =
  | 'noodle'
  | 'bento'
  | 'hotpot'
  | 'korean'
  | 'dimsum'
  | 'izakaya'
  | 'bakery'
  | 'drink'
  | 'coffee'
  | 'sushi'
  | 'pasta'
  | 'burger'
  | 'soup'
  | 'salad'
  | 'seafood'
  | 'congee'
  | 'snack'
  | 'dessert'
  | 'rice_bowl'
  | 'breakfast';

function hashStr(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const SHOP_PALETTES = [
  { bg1: '#FDF3E7', bg2: '#F2DEC6', awning: '#9E3A2A', trim: '#E5B887', plate: '#4B281E' },
  { bg1: '#EEF3F7', bg2: '#D8E3EC', awning: '#2C4D6E', trim: '#92B4D4', plate: '#1A2D42' },
  { bg1: '#F4F1EA', bg2: '#E2DCCE', awning: '#3D5A45', trim: '#A8C4A2', plate: '#233528' },
  { bg1: '#F9EEF2', bg2: '#EED6DF', awning: '#8E3A59', trim: '#D99CB2', plate: '#4D1F30' },
  { bg1: '#F2EFE9', bg2: '#DFD8CC', awning: '#373532', trim: '#C69E6B', plate: '#1E1C1A' },
  { bg1: '#EEF6F1', bg2: '#D5E9DD', awning: '#2A6B52', trim: '#8DC4AE', plate: '#173E2F' },
  { bg1: '#FCF0E6', bg2: '#F4D8C1', awning: '#B55128', trim: '#EBAA82', plate: '#5C2610' },
  { bg1: '#F1EFF8', bg2: '#DDD8EE', awning: '#4F4278', trim: '#B3A4DB', plate: '#2A2245' },
  { bg1: '#F7F4E8', bg2: '#EAE2C5', awning: '#7A5C22', trim: '#D8BD7A', plate: '#423111' },
  { bg1: '#EDF4F4', bg2: '#D3E5E6', awning: '#256066', trim: '#84BEC4', plate: '#14383B' },
];

export function buildTakeoutShopCover(opts: {
  id: string;
  name: string;
  cuisine: string;
  visual: TakeoutCuisineVisual;
  index: number;
}): string {
  const h = hashStr(`${opts.id}_${opts.name}_${opts.index}`);
  const pal = SHOP_PALETTES[opts.index % SHOP_PALETTES.length];
  const shiftX = (h % 22) - 11;
  const motifSeed = h % 5;

  const badgeIcon = (() => {
    switch (opts.visual) {
      case 'noodle':
      case 'soup':
        return `<path d="M98 76 C98 94 142 94 142 76 Z" fill="${pal.plate}"/><ellipse cx="120" cy="76" rx="22" ry="5" fill="#F8E2B8"/><path d="M108 66 Q112 58 109 52 M120 65 Q124 56 120 50 M131 66 Q135 58 131 52" stroke="${pal.awning}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      case 'drink':
      case 'coffee':
        return `<rect x="108" y="58" width="24" height="32" rx="4" fill="#FFFFFF" stroke="${pal.plate}" stroke-width="2"/><rect x="110" y="67" width="20" height="20" rx="2" fill="${pal.trim}"/><line x1="124" y1="49" x2="120" y2="66" stroke="${pal.awning}" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'bakery':
      case 'dessert':
        return `<path d="M99 84 Q120 58 141 84 Z" fill="${pal.trim}" stroke="${pal.plate}" stroke-width="1.8"/><circle cx="120" cy="67" r="4.5" fill="${pal.awning}"/>`;
      case 'hotpot':
      case 'seafood':
        return `<ellipse cx="120" cy="79" rx="24" ry="10" fill="${pal.plate}"/><ellipse cx="120" cy="76" rx="19" ry="7" fill="${pal.awning}"/><circle cx="113" cy="75" r="3" fill="#F6D58E"/><circle cx="126" cy="77" r="2.8" fill="#E9967A"/>`;
      default:
        return `<rect x="97" y="62" width="46" height="26" rx="5" fill="${pal.plate}"/><rect x="101" y="66" width="18" height="18" rx="3" fill="#FFF8EB"/><rect x="122" y="66" width="17" height="8" rx="2" fill="${pal.trim}"/><rect x="122" y="76" width="17" height="8" rx="2" fill="${pal.awning}"/>`;
    }
  })();

  const windowPattern =
    motifSeed % 2 === 0
      ? `<rect x="34" y="64" width="38" height="44" rx="4" fill="#FFFDF8" stroke="${pal.plate}" stroke-width="1.5"/><rect x="168" y="64" width="38" height="44" rx="4" fill="#FFFDF8" stroke="${pal.plate}" stroke-width="1.5"/>`
      : `<circle cx="53" cy="84" r="18" fill="#FFFDF8" stroke="${pal.plate}" stroke-width="1.5"/><circle cx="187" cy="84" r="18" fill="#FFFDF8" stroke="${pal.plate}" stroke-width="1.5"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140">
    <defs>
      <linearGradient id="g${opts.index}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pal.bg1}"/>
        <stop offset="100%" stop-color="${pal.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="240" height="140" fill="url(#g${opts.index})"/>
    <circle cx="${195 + shiftX}" cy="24" r="28" fill="${pal.trim}" opacity="0.22"/>
    <rect x="20" y="34" width="200" height="92" rx="10" fill="#FFFFFF" opacity="0.72"/>
    <path d="M16 36 L224 36 L216 54 L24 54 Z" fill="${pal.awning}"/>
    <path d="M36 36 L44 54 M66 36 L74 54 M96 36 L104 54 M126 36 L134 54 M156 36 L164 54 M186 36 L194 54" stroke="#FFFFFF" stroke-width="4" opacity="0.25"/>
    ${windowPattern}
    <circle cx="120" cy="76" r="28" fill="${pal.bg1}" stroke="${pal.trim}" stroke-width="1.5"/>
    ${badgeIcon}
    <rect x="46" y="108" width="148" height="22" rx="6" fill="${pal.plate}"/>
    <text x="120" y="122" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">${escapeXml(opts.name.slice(0, 10))}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DISH_SURFACE_TONES = [
  ['#F9F4ED', '#ECE3D5'],
  ['#F4F6F8', '#E3E8EE'],
  ['#FBF2EB', '#F0DFD0'],
  ['#F2F6F2', '#E0EAE0'],
  ['#F7F3F8', '#E9E1EC'],
  ['#FBF7EA', '#EFE6CC'],
];

const PROTEIN_ACCENTS = [
  '#C85A32',
  '#B83B2E',
  '#D98A3C',
  '#4F7D4E',
  '#7D4E38',
  '#D16C5A',
  '#5A6D8A',
  '#A64B63',
  '#8B6D3B',
  '#3A736A',
];

export function buildTakeoutDishPhoto(opts: {
  id: string;
  title: string;
  visual: TakeoutCuisineVisual;
  shopIndex: number;
  dishIndex: number;
}): string {
  const h = hashStr(`${opts.id}_${opts.title}_${opts.shopIndex}_${opts.dishIndex}`);
  const surf = DISH_SURFACE_TONES[(h + opts.dishIndex) % DISH_SURFACE_TONES.length];
  const accent = PROTEIN_ACCENTS[(h + opts.shopIndex * 3 + opts.dishIndex) % PROTEIN_ACCENTS.length];
  const secAccent = PROTEIN_ACCENTS[(h + opts.dishIndex * 5 + 2) % PROTEIN_ACCENTS.length];
  const bowlColor = (h % 3 === 0) ? '#27272A' : (h % 3 === 1) ? '#F8FAFC' : '#574C44';
  const rimColor = bowlColor === '#F8FAFC' ? '#D4D4D8' : '#71717A';
  const offsetX = (h % 7) - 3;
  const offsetY = ((h >> 3) % 7) - 3;
  const garnishCount = 2 + (h % 4);
  const rotDeg = ((h % 9) - 4) * 3;

  const garnishDots = Array.from({ length: garnishCount }, (_, idx) => {
    const gx = 68 + ((h + idx * 19) % 44);
    const gy = 66 + ((h + idx * 17) % 36);
    const gr = 3 + ((idx + h) % 3);
    return `<circle cx="${gx}" cy="${gy}" r="${gr}" fill="${idx % 2 === 0 ? '#65A30D' : '#FACC15'}" opacity="0.9"/>`;
  }).join('');

  const centerArt = (() => {
    switch (opts.visual) {
      case 'noodle':
      case 'soup':
      case 'congee':
        return `
          <ellipse cx="90" cy="90" rx="50" ry="44" fill="${bowlColor}" stroke="${rimColor}" stroke-width="2.5"/>
          <ellipse cx="90" cy="88" rx="41" ry="35" fill="${accent}" opacity="0.88"/>
          <path d="M58 84 Q78 72 96 86 T124 82" stroke="#FEF3C7" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <path d="M62 94 Q84 82 104 96 T120 92" stroke="#FDE68A" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="75" cy="78" rx="11" ry="7" fill="${secAccent}"/>
          <circle cx="107" cy="79" r="9" fill="#FFFBEB"/>
          <circle cx="108" cy="79" r="4.2" fill="#F59E0B"/>
          ${garnishDots}
        `;
      case 'drink':
      case 'coffee':
        return `
          <rect x="61" y="42" width="58" height="92" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
          <rect x="65" y="62" width="50" height="68" rx="9" fill="${accent}" opacity="0.88"/>
          <ellipse cx="90" cy="63" rx="25" ry="7" fill="${secAccent}" opacity="0.65"/>
          <rect x="73" y="72" width="12" height="12" rx="3" fill="#FFFFFF" opacity="0.45" transform="rotate(${rotDeg} 79 78)"/>
          <rect x="94" y="84" width="11" height="11" rx="3" fill="#FFFFFF" opacity="0.4" transform="rotate(${-rotDeg} 99 89)"/>
          <line x1="103" y1="24" x2="92" y2="78" stroke="#27272A" stroke-width="5" stroke-linecap="round"/>
          ${garnishDots}
        `;
      case 'bakery':
      case 'dessert':
        return `
          <ellipse cx="90" cy="96" rx="52" ry="40" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2.5"/>
          <path d="M52 96 Q90 42 128 96 Z" fill="${accent}"/>
          <path d="M60 90 Q90 62 120 90" stroke="#FFFBEB" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="90" cy="62" r="7.5" fill="${secAccent}"/>
          ${garnishDots}
        `;
      case 'dimsum':
      case 'breakfast':
        return `
          <circle cx="90" cy="90" r="50" fill="#D6B283" stroke="#A88253" stroke-width="3"/>
          <circle cx="90" cy="90" r="42" fill="#F6E5C8"/>
          <circle cx="74" cy="78" r="13" fill="#FFFDF7" stroke="#E7D7BC" stroke-width="1.5"/>
          <circle cx="105" cy="78" r="13" fill="#FFFDF7" stroke="#E7D7BC" stroke-width="1.5"/>
          <circle cx="75" cy="105" r="12" fill="#FFFDF7" stroke="#E7D7BC" stroke-width="1.5"/>
          <circle cx="105" cy="105" r="12" fill="${accent}" opacity="0.88"/>
          ${garnishDots}
        `;
      case 'izakaya':
      case 'burger':
      case 'snack':
        return `
          <rect x="38" y="48" width="104" height="84" rx="14" fill="${bowlColor}" stroke="${rimColor}" stroke-width="2.5" transform="rotate(${rotDeg / 2} 90 90)"/>
          <line x1="54" y1="74" x2="126" y2="74" stroke="#A16207" stroke-width="3" stroke-linecap="round"/>
          <line x1="54" y1="98" x2="126" y2="98" stroke="#A16207" stroke-width="3" stroke-linecap="round"/>
          <rect x="64" y="65" width="18" height="17" rx="5" fill="${accent}"/>
          <rect x="88" y="65" width="18" height="17" rx="5" fill="${secAccent}"/>
          <rect x="64" y="89" width="22" height="17" rx="5" fill="${secAccent}"/>
          <rect x="92" y="89" width="20" height="17" rx="5" fill="${accent}"/>
          ${garnishDots}
        `;
      case 'sushi':
      case 'seafood':
        return `
          <rect x="34" y="54" width="112" height="72" rx="10" fill="#27272A" stroke="#52525B" stroke-width="2.5"/>
          <rect x="48" y="68" width="24" height="44" rx="6" fill="#FFFFFF"/>
          <rect x="48" y="68" width="24" height="20" rx="5" fill="${accent}"/>
          <rect x="78" y="68" width="24" height="44" rx="6" fill="#FFFFFF"/>
          <rect x="78" y="68" width="24" height="20" rx="5" fill="${secAccent}"/>
          <rect x="108" y="68" width="24" height="44" rx="6" fill="#FFFFFF"/>
          <rect x="108" y="68" width="24" height="20" rx="5" fill="${accent}"/>
          ${garnishDots}
        `;
      case 'salad':
      case 'pasta':
        return `
          <circle cx="90" cy="90" r="50" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="2.5"/>
          <circle cx="90" cy="90" r="39" fill="#DCFCE7" opacity="0.9"/>
          <path d="M62 84 Q88 64 114 86 Q94 110 66 98 Z" fill="${accent}" opacity="0.86"/>
          <circle cx="74" cy="78" r="8" fill="${secAccent}"/>
          <circle cx="106" cy="98" r="9" fill="#FBBF24"/>
          ${garnishDots}
        `;
      default:
        // bento / rice_bowl / korean / hotpot
        return `
          <rect x="36" y="46" width="108" height="88" rx="16" fill="${bowlColor}" stroke="${rimColor}" stroke-width="2.5"/>
          <rect x="44" y="54" width="46" height="72" rx="9" fill="#FFFDF9"/>
          <rect x="95" y="54" width="41" height="34" rx="8" fill="${accent}"/>
          <rect x="95" y="92" width="41" height="34" rx="8" fill="${secAccent}"/>
          <circle cx="67" cy="88" r="6" fill="#18181B" opacity="0.75"/>
          ${garnishDots}
        `;
    }
  })();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
    <defs>
      <linearGradient id="d${opts.shopIndex}_${opts.dishIndex}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${surf[0]}"/>
        <stop offset="100%" stop-color="${surf[1]}"/>
      </linearGradient>
    </defs>
    <rect width="180" height="180" fill="url(#d${opts.shopIndex}_${opts.dishIndex})"/>
    <circle cx="${140 + offsetX}" cy="${36 + offsetY}" r="36" fill="${accent}" opacity="0.1"/>
    <circle cx="${36 - offsetX}" cy="${144 - offsetY}" r="28" fill="${secAccent}" opacity="0.1"/>
    <g transform="translate(${offsetX}, ${offsetY})">
      ${centerArt}
    </g>
    <rect x="14" y="148" width="152" height="22" rx="7" fill="#18181B" opacity="0.78"/>
    <text x="90" y="162.5" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">${escapeXml(opts.title.slice(0, 11))}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
