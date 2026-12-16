// Generates lightweight SVG placeholder illustrations into public/images/placeholders.
// Replace them with real project photos (JPG/WebP) and update the paths in /content.
// Run: npm run placeholders
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/images/placeholders/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const C = {
  green: "#2f7a3e",
  blue: "#1f5fa8",
  black: "#1c1c1c",
  brick: "#9c3b2a",
  beige: "#d6c49e",
  grey: "#7f8682",
  faded: "#8d9a8f",
};
const STEEL = "#2b2f2c";

// Kenyan setting for project illustrations: Ngong-style hills, flat-topped acacias, a mabati-roofed
// house, cabro paving and red murram soil.
const acacia = (x, base, s = 1) => `<g transform="translate(${x} ${base}) scale(${s})">
<path d="M0 0 C2 -40 -6 -70 -2 -110 M-2 -80 C-20 -95 -40 -100 -60 -112 M0 -90 C20 -104 40 -108 62 -118" stroke="#4a3b2c" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-122" rx="110" ry="20" fill="#5b7a3c"/><ellipse cx="-30" cy="-132" rx="70" ry="14" fill="#6b8a48"/><ellipse cx="38" cy="-128" rx="60" ry="12" fill="#4f6d33"/></g>`;
const mabatiHouse = (x, base) => `<g transform="translate(${x} ${base})">
<rect x="0" y="-120" width="230" height="120" fill="#efe3c8"/>
<polygon points="-18,-118 115,-185 248,-118" fill="#8f989e"/>
${Array.from({ length: 14 }, (_, i) => `<line x1="${-10 + i * 18}" y1="-118" x2="${115 + (i - 7) * 4}" y2="-182" stroke="#7a8389" stroke-width="2"/>`).join("")}
<rect x="30" y="-90" width="44" height="40" fill="#6d8ea3"/><rect x="150" y="-95" width="48" height="95" fill="#7b4a2e"/></g>`;

function kenyaScene(w, ground) {
  return `<path d="M0 ${ground - 120} Q ${w * 0.15} ${ground - 210} ${w * 0.3} ${ground - 130} Q ${w * 0.42} ${ground - 185} ${w * 0.56} ${ground - 125} Q ${w * 0.75} ${ground - 220} ${w} ${ground - 135} V ${ground} H 0Z" fill="#8fa784" opacity=".6"/>
<rect y="${ground - 40}" width="${w}" height="40" fill="#b5683f" opacity=".85"/>
${mabatiHouse(w * 0.62, ground - 20)}
${acacia(w * 0.12, ground - 20, 1.1)}${acacia(w * 0.9, ground - 25, 0.9)}${acacia(w * 0.45, ground - 30, 0.6)}`;
}

function frame(inner, { w = 1200, h = 800, label = "PLACEHOLDER – replace with a real project photo", kenya = false } = {}) {
  const ground = Math.round(h * 0.75);
  let lines = "";
  for (let x = -200; x < w + 200; x += 260) lines += `<line x1="${x}" y1="${h}" x2="${x + 120}" y2="${ground}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdfe6"/><stop offset="1" stop-color="#f4f3ee"/></linearGradient>
<pattern id="mesh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H9M0 0V9" stroke="#000" stroke-opacity=".14" stroke-width="1.4"/></pattern>
<pattern id="cabro" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="#a39886"/><path d="M0 0H44M0 11H44M11 0V11M33 11V22" stroke="#857a69" stroke-width="2"/></pattern>
<linearGradient id="shadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#sky)"/>
<circle cx="${w - 170}" cy="${Math.round(h * 0.16)}" r="58" fill="#f6d27a" opacity="${kenya ? ".9" : ".6"}"/>
${kenya ? "" : `<path d="M0 ${ground - 40} Q ${w * 0.25} ${ground - 90} ${w * 0.5} ${ground - 50} T ${w} ${ground - 60} V ${ground} H 0Z" fill="#b9c8b4" opacity=".55"/>`}
${kenya ? kenyaScene(w, ground) : ""}
${kenya
  ? `<rect y="${ground}" width="${w}" height="${h - ground}" fill="url(#cabro)"/><rect y="${h - 28}" width="${w}" height="28" fill="#b5683f"/>`
  : `<rect y="${ground}" width="${w}" height="${h - ground}" fill="#d8d4c9"/>\n<g stroke="#c5c0b3" stroke-width="3">${lines}</g>`}
${inner}
${label ? `<rect x="${w - 560}" y="${h - 52}" width="540" height="34" rx="6" fill="#fff" opacity=".75"/>
<text x="${w - 290}" y="${h - 29}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="#555">${label}</text>` : ""}
</svg>`;
}

const car = (x, y, c = "#5b6470", s = 1) => `<g transform="translate(${x} ${y - 85 * s}) scale(${s})">
<ellipse cx="115" cy="86" rx="125" ry="9" fill="#000" opacity=".15"/>
<rect x="0" y="30" width="230" height="42" rx="15" fill="${c}"/>
<path d="M38 32 Q60 -2 102 0 H150 Q182 2 204 32Z" fill="${c}"/>
<path d="M62 29 Q78 8 102 7 H118 V29Z M126 7 H147 Q170 9 186 29 H126Z" fill="#d6e6ee" opacity=".9"/>
<circle cx="55" cy="72" r="18" fill="#1d1f1e"/><circle cx="175" cy="72" r="18" fill="#1d1f1e"/>
<circle cx="55" cy="72" r="7" fill="#9a9e9b"/><circle cx="175" cy="72" r="7" fill="#9a9e9b"/></g>`;

const net = (points, color) => `<polygon points="${points}" fill="${color}"/><polygon points="${points}" fill="url(#mesh)"/>`;
const post = (x, top, bottom = 600, w = 14) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${bottom - top}" fill="${STEEL}"/>`;
const carColors = ["#5b6470", "#a33b32", "#e8e8e6", "#2d3d5c", "#8c8f91", "#3c3f3e"];

function cantilever(color, { torn = false } = {}) {
  let s = "";
  for (const x of [200, 600, 1000]) s += post(x, 300) + `<path d="M${x} 305 L${x - 330} 350" stroke="${STEEL}" stroke-width="10"/>`;
  s += `<rect x="40" y="350" width="1120" height="120" fill="url(#shadow)"/>`;
  s += net("40,330 1160,290 1160,330 40,372", color);
  s += `<line x1="40" y1="372" x2="1160" y2="330" stroke="${STEEL}" stroke-width="6"/>`;
  if (torn) {
    s += `<path d="M260 338 l40 -6 l-12 22 l30 -4 l-50 20Z M720 318 l60 -8 l-20 26 l-46 4Z M980 300 l40 -4 l-8 18Z" fill="#e9eef0"/>`;
    s += `<path d="M420 360 q20 40 -6 70 M860 340 q16 30 -10 60" stroke="${color}" stroke-width="7" fill="none"/>`;
  }
  s += car(110, 600, carColors[0]) + car(480, 600, carColors[1]) + car(850, 600, carColors[2]);
  return s;
}

function pyramid(color, dome = false) {
  let s = "";
  for (const cx of [230, 600, 970]) {
    s += post(cx - 165, 365) + post(cx + 165, 365);
    s += dome
      ? `<path d="M${cx - 180} 365 Q ${cx} 160 ${cx + 180} 365Z" fill="${color}"/><path d="M${cx - 180} 365 Q ${cx} 160 ${cx + 180} 365Z" fill="url(#mesh)"/>`
      : net(`${cx - 185},365 ${cx},200 ${cx + 185},365`, color) +
        `<path d="M${cx} 200 L${cx} 365" stroke="#000" stroke-opacity=".18" stroke-width="3"/>`;
    s += `<line x1="${cx - 185}" y1="365" x2="${cx + 185}" y2="365" stroke="${STEEL}" stroke-width="6"/>`;
  }
  s += car(115, 600, carColors[3]) + car(485, 600, carColors[4]) + car(855, 600, carColors[0]);
  return s;
}

function multibay(color, w = 1200) {
  let s = "";
  const mid = w / 2;
  for (let x = 160; x < w; x += 320) s += post(x, 285, 600, 16);
  s += net(`20,340 ${mid},265 ${w - 20},340 ${w - 20},372 ${mid},298 20,372`, color);
  s += `<polyline points="20,372 ${mid},298 ${w - 20},372" fill="none" stroke="${STEEL}" stroke-width="6"/>`;
  const n = Math.floor((w - 60) / 250);
  for (let i = 0; i < n; i++) s += car(40 + i * 250, 610, carColors[i % carColors.length], 0.92);
  return s;
}

function shadenet() {
  let s = "";
  const rolls = [C.green, C.blue, C.black, C.beige, C.brick, C.grey];
  rolls.forEach((c, i) => {
    const x = 120 + (i % 3) * 330;
    const y = i < 3 ? 470 : 360;
    s += `<rect x="${x}" y="${y}" width="280" height="110" fill="${c}"/><rect x="${x}" y="${y}" width="280" height="110" fill="url(#mesh)"/>`;
    s += `<ellipse cx="${x + 280}" cy="${y + 55}" rx="26" ry="55" fill="${c}"/><ellipse cx="${x + 280}" cy="${y + 55}" rx="9" ry="20" fill="#444"/>`;
  });
  s += net("150,600 1080,600 1050,660 180,660", C.green);
  return s;
}

function sail(c1, c2) {
  let s = post(140, 180) + post(1060, 200) + post(610, 260);
  s += `<path d="M140 190 Q 420 300 700 330 Q 430 360 360 440 Q 260 300 140 190Z" fill="${c1}"/><path d="M140 190 Q 420 300 700 330 Q 430 360 360 440 Q 260 300 140 190Z" fill="url(#mesh)"/>`;
  s += `<path d="M1060 210 Q 820 250 520 270 Q 700 330 820 430 Q 900 300 1060 210Z" fill="${c2}"/><path d="M1060 210 Q 820 250 520 270 Q 700 330 820 430 Q 900 300 1060 210Z" fill="url(#mesh)"/>`;
  s += `<rect x="380" y="520" width="440" height="16" rx="4" fill="#8b6b4a"/><rect x="400" y="536" width="10" height="64" fill="#8b6b4a"/><rect x="790" y="536" width="10" height="64" fill="#8b6b4a"/>`;
  return s;
}

function pergola(color) {
  let s = post(230, 290, 600, 18) + post(970, 290, 600, 18);
  s += net("200,280 1000,280 1040,320 160,320", color);
  for (let x = 180; x <= 1020; x += 70) s += `<rect x="${x}" y="272" width="12" height="52" fill="${STEEL}"/>`;
  s += `<rect x="150" y="318" width="900" height="12" fill="${STEEL}"/>`;
  s += `<rect x="470" y="500" width="260" height="14" rx="4" fill="#7a5c3e"/><rect x="590" y="514" width="16" height="86" fill="#7a5c3e"/>`;
  s += `<circle cx="300" cy="560" r="40" fill="#5f8f52"/><circle cx="900" cy="560" r="46" fill="#5f8f52"/>`;
  return s;
}

function tensile(color) {
  let s = post(600, 120, 600, 18) + post(110, 390) + post(1090, 390);
  const d = "M100 390 Q 360 350 600 130 Q 840 350 1100 390 Q 600 300 100 390Z";
  s += `<path d="${d}" fill="${color}"/><path d="${d}" fill="url(#mesh)" opacity=".6"/>`;
  s += `<path d="M600 130 L100 390 M600 130 L1100 390" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>`;
  s += car(200, 610, carColors[2], 0.85) + car(790, 610, carColors[3], 0.85);
  return s;
}

function privacy(color) {
  let s = "";
  for (let x = 60; x <= 1140; x += 180) s += post(x, 380, 600, 10);
  s += net("60,390 1140,390 1140,590 60,590", color);
  s += `<line x1="60" y1="388" x2="1140" y2="388" stroke="${STEEL}" stroke-width="5"/>`;
  return s;
}

function detail(color) {
  let s = `<rect x="0" y="0" width="1200" height="800" fill="${color}"/><rect width="1200" height="800" fill="url(#mesh)"/>`;
  s += `<rect x="760" y="0" width="70" height="800" fill="${STEEL}"/><rect x="0" y="250" width="1200" height="44" fill="#3a3f3c"/>`;
  s += `<circle cx="795" cy="272" r="14" fill="#9a9e9b"/>`;
  return s;
}

function workshop() {
  let s = `<rect x="120" y="230" width="960" height="370" fill="#e9e8e3" stroke="${STEEL}" stroke-width="6"/>`;
  s += `<path d="M100 240 L600 120 L1100 240Z" fill="${STEEL}"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="220" y="${520 - i * 18}" width="520" height="14" fill="#6d7370"/>`;
  s += `<rect x="820" y="420" width="160" height="180" fill="${C.green}"/><rect x="820" y="420" width="160" height="180" fill="url(#mesh)"/>`;
  s += `<circle cx="760" cy="500" r="10" fill="#ffb02e"/><circle cx="772" cy="488" r="4" fill="#ffd27a"/><circle cx="750" cy="484" r="3" fill="#ffd27a"/>`;
  return s;
}

const files = {
  "cantilever-green": frame(cantilever(C.green), { kenya: true }),
  "cantilever-blue": frame(cantilever(C.blue), { kenya: true }),
  "pyramid-blue": frame(pyramid(C.blue), { kenya: true }),
  "dome-beige": frame(pyramid(C.beige, true)),
  "multibay-green": frame(multibay(C.green), { kenya: true }),
  "multibay-black": frame(multibay(C.black), { kenya: true }),
  shadenet: frame(shadenet()),
  "sail-brick": frame(sail(C.brick, C.beige), { kenya: true }),
  "pergola-green": frame(pergola(C.green)),
  "tensile-beige": frame(tensile(C.beige)),
  "privacy-green": frame(privacy(C.green)),
  "repair-before": frame(cantilever(C.faded, { torn: true }), { label: "PLACEHOLDER – BEFORE photo (torn, faded net)", kenya: true }),
  "repair-after": frame(cantilever(C.green), { label: "PLACEHOLDER – AFTER photo (new net)", kenya: true }),
  "detail-green": frame(detail(C.green)),
  "detail-blue": frame(detail(C.blue)),
  "detail-black": frame(detail(C.black)),
  "detail-brick": frame(detail(C.brick)),
  "diagram-cantilever": frame(cantilever(C.blue), { label: "" }),
  "diagram-pyramid": frame(pyramid(C.blue), { label: "" }),
  "diagram-dome": frame(pyramid(C.blue, true), { label: "" }),
  "diagram-multibay": frame(multibay(C.blue), { label: "" }),
  "diagram-privacy": frame(privacy(C.black), { label: "" }),
  workshop: frame(workshop(), { label: "PLACEHOLDER – workshop / team photo" }),
  hero: frame(multibay(C.blue, 1600), { w: 1600, h: 800, label: "PLACEHOLDER – hero photo or video of a finished car park shade" }),
};

for (const [name, svg] of Object.entries(files)) writeFileSync(new URL(`${name}.svg`, OUT), svg);
console.log(`Wrote ${Object.keys(files).length} placeholder images to public/images/placeholders/`);
