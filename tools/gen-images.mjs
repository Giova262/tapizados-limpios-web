// Genera las ilustraciones DEMOSTRATIVAS (SVG) de assets/img.
// Son marcadores de posición: reemplazar por fotografías reales (ver README.md).
// Uso: node tools/gen-images.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'img');
mkdirSync(out, { recursive: true });

const CLEAN = { base: '#7FB5DA', dark: '#5E9CC8', light: '#BFE0F3', wall: ['#EAF6FC', '#CFE9F6'], floor: ['#F4F9FC', '#DCEBF4'], dirty: false };
const DIRTY = { base: '#8D9AA3', dark: '#6F7B84', light: '#A9B3BA', wall: ['#E3E2DD', '#CFCCC4'], floor: ['#E6E3DC', '#CFCBC1'], dirty: true };

const defs = `<defs>
<filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="b2"><feGaussianBlur stdDeviation="14"/></filter>
<linearGradient id="sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>`;

const bg = (c, w, h, horizon) => `
<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.wall[0]}"/><stop offset="1" stop-color="${c.wall[1]}"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.floor[0]}"/><stop offset="1" stop-color="${c.floor[1]}"/></linearGradient></defs>
<rect width="${w}" height="${horizon}" fill="url(#w)"/><rect y="${horizon}" width="${w}" height="${h - horizon}" fill="url(#f)"/>`;

const star = (x, y, s, col = '#fff') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-22C2-8 8-2 22 0 8 2 2 8 0 22-2 8-8 2-22 0-8-2-2-8 0-22Z" fill="${col}"/>`;

const sparkles = (c, pts) => c.dirty ? '' : pts.map(([x, y, s], i) => star(x, y, s, i % 2 ? '#2DD4BF' : '#fff')).join('');

const stains = (c, list) => !c.dirty ? '' : list.map(([x, y, rx, ry, o = .5]) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5B4636" opacity="${o}" filter="url(#b)"/>`).join('');

function sofa(c, x, y, s = 1, st = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="350" cy="292" rx="360" ry="22" fill="#0B2A4A" opacity=".13" filter="url(#b)"/>
  <rect x="62" y="0" width="576" height="175" rx="52" fill="${c.dark}"/>
  <rect x="640" y="250" width="28" height="42" rx="6" fill="#4A3A2E" transform="translate(-60 0)"/>
  <rect x="64" y="250" width="28" height="42" rx="6" fill="#4A3A2E"/>
  <rect x="30" y="196" width="640" height="62" rx="20" fill="${c.dark}"/>
  <rect x="88" y="108" width="262" height="112" rx="30" fill="${c.base}"/>
  <rect x="350" y="108" width="262" height="112" rx="30" fill="${c.base}"/>
  <rect x="96" y="114" width="246" height="30" rx="15" fill="${c.light}" opacity=".5"/>
  <rect x="358" y="114" width="246" height="30" rx="15" fill="${c.light}" opacity=".5"/>
  <rect x="0" y="68" width="112" height="196" rx="46" fill="${c.base}"/>
  <rect x="588" y="68" width="112" height="196" rx="46" fill="${c.base}"/>
  <rect x="10" y="76" width="34" height="150" rx="17" fill="${c.light}" opacity=".45"/>
  <rect x="598" y="76" width="34" height="150" rx="17" fill="${c.light}" opacity=".35"/>
  <g transform="rotate(-9 190 80)"><rect x="130" y="22" width="130" height="118" rx="26" fill="${c.dirty ? '#A39A8C' : '#F5FBFE'}"/><rect x="140" y="30" width="110" height="20" rx="10" fill="#fff" opacity=".5"/></g>
  <g transform="rotate(8 520 84)"><rect x="458" y="30" width="124" height="112" rx="26" fill="${c.dirty ? '#7D8B94' : '#14B8A6'}"/><rect x="468" y="38" width="104" height="18" rx="9" fill="#fff" opacity=".28"/></g>
  ${st ? stains(c, [[210, 168, 58, 24], [450, 176, 40, 18, .4], [80, 190, 26, 40, .35], [330, 130, 22, 12, .45]]) : ''}
  </g>`;
}

function mattress(c, dirtyStains = true) {
  const top = c.dirty ? '#E6E1D3' : '#FFFFFF', side = c.dirty ? '#C9C2AE' : '#DCEEF8', side2 = c.dirty ? '#B8B09A' : '#BFE0F3';
  return `
  <ellipse cx="620" cy="640" rx="470" ry="42" fill="#0B2A4A" opacity=".14" filter="url(#b)"/>
  <polygon points="190,390 790,300 1030,430 420,535" fill="${top}"/>
  <polygon points="420,535 1030,430 1030,490 420,600" fill="${side}"/>
  <polygon points="190,390 420,535 420,600 190,455" fill="${side2}"/>
  <g stroke="${c.dirty ? '#B5AD97' : '#A9D2EA'}" stroke-width="3" opacity=".7" fill="none">
   <path d="M290 405 L520 520 M390 392 L620 507 M490 378 L720 493 M590 365 L820 480 M690 352 L920 467"/></g>
  <g fill="${c.dirty ? '#A99F86' : '#8FC6E6'}">${[0,1,2,3,4].flatMap(i=>[0,1,2]).length ? '' : ''}</g>
  <path d="M640 520 L1030 455" stroke="${c.dirty ? '#A99F86' : '#8FC6E6'}" stroke-width="3" opacity=".6"/>
  <g transform="rotate(-9 520 400)"><rect x="410" y="350" width="240" height="90" rx="40" fill="${c.dirty ? '#D9D3C0' : '#fff'}"/><rect x="430" y="358" width="200" height="20" rx="10" fill="#fff" opacity=".6"/></g>
  <rect x="150" y="598" width="40" height="40" rx="6" fill="#4A3A2E" transform="translate(270 0)"/>
  <rect x="990" y="488" width="36" height="46" rx="6" fill="#4A3A2E" transform="translate(-6 0)"/>
  ${dirtyStains ? stains(c, [[620, 440, 90, 36, .5], [800, 400, 50, 24, .4], [470, 470, 36, 18, .45], [930, 440, 40, 18, .35]]) : ''}`;
}

function chair(c, x, y, tone) {
  return `<g transform="translate(${x} ${y})">
  <ellipse cx="120" cy="326" rx="140" ry="16" fill="#0B2A4A" opacity=".13" filter="url(#b)"/>
  <rect x="26" y="150" width="14" height="176" rx="5" fill="#6B4E3A"/><rect x="200" y="150" width="14" height="176" rx="5" fill="#6B4E3A"/>
  <rect x="48" y="250" width="12" height="76" rx="5" fill="#573E2E"/><rect x="180" y="250" width="12" height="76" rx="5" fill="#573E2E"/>
  <rect x="20" y="0" width="200" height="190" rx="34" fill="${c.dark}"/>
  <rect x="38" y="18" width="164" height="150" rx="24" fill="${tone || c.base}"/>
  <rect x="0" y="190" width="240" height="64" rx="22" fill="${tone || c.base}"/>
  <rect x="10" y="196" width="220" height="16" rx="8" fill="${c.light}" opacity=".5"/>
  ${c.dirty ? `<ellipse cx="120" cy="222" rx="46" ry="14" fill="#5B4636" opacity=".45" filter="url(#b)"/><ellipse cx="90" cy="80" rx="30" ry="22" fill="#5B4636" opacity=".35" filter="url(#b)"/>` : ''}
  </g>`;
}

function rug(c) {
  const a = c.dirty ? '#A9A190' : '#8FC6E6', b = c.dirty ? '#938B7A' : '#14B8A6', m = c.dirty ? '#BDB6A5' : '#F4FAFD';
  return `<ellipse cx="620" cy="590" rx="520" ry="46" fill="#0B2A4A" opacity=".1" filter="url(#b)"/>
  <polygon points="140,560 360,330 1060,330 1160,560" fill="${a}"/>
  <polygon points="185,545 385,355 1035,355 1115,545" fill="${m}"/>
  <polygon points="235,530 410,380 1010,380 1070,530" fill="${a}" opacity=".5"/>
  <polygon points="300,515 440,405 975,405 1018,515" fill="${b}" opacity=".85"/>
  <g fill="${m}" opacity=".9">${[0,1,2,3,4,5].map(i => `<polygon points="${500+i*80},460 ${530+i*80},425 ${560+i*80},460 ${530+i*80},495"/>`).join('')}</g>
  <g stroke="${m}" stroke-width="5">${Array.from({length: 22}, (_, i) => `<line x1="${150 + i * 45}" y1="${i<=4?570:560}" x2="${140 + i * 46}" y2="${586}"/>`).join('')}</g>
  ${c.dirty ? stains(c, [[620, 450, 110, 26, .5], [850, 480, 60, 18, .45], [420, 470, 50, 16, .4]]) : ''}`;
}

function carSeat(c) {
  const s = c.dirty ? '#5A6168' : '#2B3F57', hl = c.dirty ? '#7A8086' : '#4A6585';
  return `
  <rect x="0" y="0" width="1200" height="520" fill="${c.dirty ? '#C9CED1' : '#D9EFFA'}"/>
  <path d="M120 60 H1080 L1120 380 H80 Z" fill="${c.dirty ? '#DCDFE0' : '#EAF7FD'}" opacity=".9"/>
  <rect x="0" y="520" width="1200" height="280" fill="${c.dirty ? '#3A3F44' : '#1F3247'}"/>
  <ellipse cx="600" cy="690" rx="360" ry="40" fill="#000" opacity=".25" filter="url(#b)"/>
  <rect x="380" y="130" width="440" height="470" rx="70" fill="${s}"/>
  <rect x="470" y="40" width="260" height="130" rx="50" fill="${s}"/>
  <rect x="420" y="170" width="360" height="400" rx="50" fill="${hl}" opacity=".55"/>
  <path d="M600 190 V550 M510 190 V550 M690 190 V550" stroke="${s}" stroke-width="6" opacity=".6"/>
  <rect x="330" y="540" width="540" height="130" rx="46" fill="${s}"/>
  <rect x="360" y="552" width="480" height="40" rx="20" fill="${hl}" opacity=".6"/>
  ${c.dirty ? stains(c, [[600, 330, 100, 60, .5], [540, 600, 70, 20, .5]]) : ''}`;
}

function pouf(c) {
  return `<ellipse cx="600" cy="640" rx="300" ry="34" fill="#0B2A4A" opacity=".14" filter="url(#b)"/>
  <g transform="translate(240 380)">
  <rect x="0" y="40" width="300" height="190" rx="70" fill="${c.base}"/><ellipse cx="150" cy="50" rx="150" ry="40" fill="${c.light}"/>
  <rect x="26" y="214" width="12" height="34" fill="#6B4E3A"/><rect x="262" y="214" width="12" height="34" fill="#6B4E3A"/></g>
  <g transform="rotate(-12 780 420)"><rect x="660" y="300" width="250" height="250" rx="50" fill="${c.dirty ? '#A39A8C' : '#14B8A6'}"/><rect x="678" y="316" width="214" height="34" rx="17" fill="#fff" opacity=".3"/></g>
  <g transform="rotate(8 520 300)"><rect x="440" y="230" width="190" height="170" rx="36" fill="${c.dirty ? '#8A949B' : '#fff'}"/></g>
  ${c.dirty ? stains(c, [[360, 440, 50, 22, .5], [760, 440, 44, 30, .45]]) : ''}`;
}

const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${defs}${body}</svg>`;
const write = (name, s) => writeFileSync(join(out, name), s);
const W = 1200, H = 800;

function scene(name, label, c, draw, horizon = 540, spark = [[1010, 220, 1.2], [180, 300, .8], [900, 120, .7]]) {
  write(name, svg(W, H, bg(c, W, H, horizon) + draw(c) + sparkles(c, spark), label));
}

// Servicios
scene('servicio-sillones.svg', 'Ilustración demostrativa de un sillón limpio', CLEAN, c => sofa(c, 250, 330, 1), 560, [[240, 300, 1.2], [980, 360, .9], [1030, 220, 1.4], [140, 470, .7]]);
scene('servicio-colchones.svg', 'Ilustración demostrativa de un colchón limpio', CLEAN, c => mattress(c), 330);
scene('servicio-sillas.svg', 'Ilustración demostrativa de sillas tapizadas limpias', CLEAN, c => chair(c, 210, 260, '#7FB5DA') + chair(c, 560, 260, '#14B8A6') + chair(c, 910, 260, '#7FB5DA').replace('translate(910', 'translate(910'), 520, [[200, 230, 1.2], [1090, 280, .9], [620, 200, .8]]);
scene('servicio-alfombras.svg', 'Ilustración demostrativa de una alfombra limpia', CLEAN, c => rug(c), 300);
scene('servicio-vehiculos.svg', 'Ilustración demostrativa del interior de un vehículo limpio', CLEAN, c => carSeat(c), 800, [[300, 220, 1.3], [940, 300, 1.0], [880, 560, .8]]);
scene('servicio-otros.svg', 'Ilustración demostrativa de pouf y almohadones limpios', CLEAN, c => pouf(c), 520);

// Antes y después
for (const [tag, c] of [['antes', DIRTY], ['despues', CLEAN]]) {
  scene(`${tag}-sillon.svg`, `Ilustración demostrativa de sillón (${tag === 'antes' ? 'antes' : 'después'})`, c, k => sofa(k, 250, 330, 1), 560, [[240, 300, 1.2], [980, 360, .9], [1030, 220, 1.4]]);
  scene(`${tag}-colchon.svg`, `Ilustración demostrativa de colchón (${tag === 'antes' ? 'antes' : 'después'})`, c, k => mattress(k), 330, [[300, 300, 1.2], [960, 360, 1], [800, 240, .8]]);
}

// Hero y nosotros
const heroBody = c => `${bg(c, 1600, 1000, 640)}
  <rect x="1020" y="90" width="380" height="440" rx="14" fill="#fff" opacity=".85"/>
  <rect x="1036" y="106" width="348" height="408" rx="8" fill="#CBEAF8"/>
  <path d="M1210 106 V514 M1036 310 H1384" stroke="#fff" stroke-width="10"/>
  <polygon points="1036,106 1384,106 1384,514 1036,514" fill="url(#sun)" opacity=".5"/>
  <polygon points="780,640 1500,1000 200,1000 260,640" fill="url(#sun)" opacity=".35"/>
  <g transform="translate(200 120)"><rect x="0" y="0" width="190" height="14" rx="4" fill="#0B2A4A" opacity=".85"/><rect x="40" y="14" width="3" height="110" fill="#0B2A4A" opacity=".5"/><rect x="150" y="14" width="3" height="80" fill="#0B2A4A" opacity=".5"/>
  <path d="M95 126 q-50 10 -60 60 q60 -4 60 -60z" fill="#14B8A6"/></g>
  <g transform="translate(560 520)"><rect x="-20" y="150" width="70" height="76" rx="10" fill="#fff"/><path d="M15 150 C-30 90 -20 30 15 -20 C50 30 60 90 15 150Z" fill="#14B8A6"/><path d="M15 150 C60 100 100 80 120 30 C70 40 30 80 15 150Z" fill="#0F9B8C"/></g>
  ${sofa(c, 690, 470, 1.2)}${sparkles(c, [[760, 440, 1.8], [1480, 560, 1.4], [1100, 400, 1], [620, 700, 1.1], [1500, 800, .9]])}`;
write('hero.svg', svg(1600, 1000, heroBody(CLEAN), 'Ilustración demostrativa de un sillón limpio en un living luminoso'));
scene('nosotros.svg', 'Ilustración demostrativa de equipo de limpieza', CLEAN, c => pouf(c) + sofa(c, 120, 330, .5), 540);

// Favicon
writeFileSync(join(out, '..', '..', 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0B2A4A"/><path d="M14 38c0-6 3-9 8-9h20c5 0 8 3 8 9v8H14z" fill="#7FB5DA"/><rect x="10" y="30" width="10" height="16" rx="5" fill="#BFE0F3"/><rect x="44" y="30" width="10" height="16" rx="5" fill="#BFE0F3"/><path d="M44 8l2.6 6.4L53 17l-6.4 2.6L44 26l-2.6-6.4L35 17l6.4-2.6z" fill="#2DD4BF"/></svg>`);
console.log('SVG generados en', out);
