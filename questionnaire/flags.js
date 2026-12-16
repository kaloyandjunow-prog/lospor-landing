// Flags drawn as SVG: Windows shows the emoji flags as two letters.
const stripes = (colours, vertical = false) => {
  const n = colours.length;
  return colours.map((fill, i) => vertical
    ? `<rect x="${(i * 900) / n}" y="0" width="${900 / n}" height="600" fill="${fill}"/>`
    : `<rect x="0" y="${(i * 600) / n}" width="900" height="${600 / n}" fill="${fill}"/>`).join("");
};

function star(cx, cy, outer, inner, rotation) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i * Math.PI) / 5;
    points.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return points.join(" ");
}

const svg = body => `<svg viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;

export const FLAGS = {
  bg: svg(stripes(["#ffffff", "#00966e", "#d62612"])),
  uk: svg(stripes(["#0057b7", "#ffd700"])),
  ru: svg(stripes(["#ffffff", "#0039a6", "#d52b1e"])),
  de: svg(stripes(["#000000", "#dd0000", "#ffce00"])),
  tr: svg(`<rect width="900" height="600" fill="#e30a17"/><circle cx="320" cy="300" r="150" fill="#ffffff"/><circle cx="357.5" cy="300" r="120" fill="#e30a17"/><polygon fill="#ffffff" points="${star(487.5, 300, 75, 30, Math.PI)}"/>`),
  en: `<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><clipPath id="flag-gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#flag-gb-t)" stroke="#c8102e" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#ffffff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#c8102e" stroke-width="6"/></svg>`,
};
