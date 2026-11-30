import { SYMBOL_SVG } from "../brand.mjs";
import { CONTENT, DEFAULT_LOCALE, LOCALE_PATH, LOCALES } from "../content.mjs";

/**
 * Renders one locale of the landing page as a complete static document.
 *
 * There is no client-side templating and no runtime language switch, because
 * `_headers` sets `script-src 'none'`. Each locale is a real URL with its own
 * `lang`, canonical and alternates, which is what search engines want anyway.
 *
 * `style-src 'self'` also rules out inline style attributes, so every colour
 * and size, including the example chart's, lives in styles.css as a class.
 */

const SITE = "https://lospor.org";

/** Absolute URL for a locale, with the default locale living at the root. */
export function localeUrl(locale) {
  return SITE + LOCALE_PATH[locale];
}

function escape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Copy already containing entities (&copy;, &middot;) is passed through. */
function raw(value) {
  return String(value);
}

function alternates(locale) {
  const links = LOCALES.map(
    other => `  <link rel="alternate" hreflang="${other}" href="${localeUrl(other)}">`,
  );
  links.push(`  <link rel="alternate" hreflang="x-default" href="${localeUrl(DEFAULT_LOCALE)}">`);
  return links.join("\n") + `\n  <link rel="canonical" href="${localeUrl(locale)}">`;
}

/**
 * The page's one picture: an anaesthetic record as the app draws it, with
 * made-up values. Five-minute columns from 22:00, four lanes, and the amber
 * "now" marker. Drawn in SVG so it scales, inherits the theme and costs no
 * request; labels come from the locale.
 */
function chart(c) {
  const times = ["22:00", "22:05", "22:10", "22:15", "22:20", "22:25", "22:30", "22:35"];
  const x = index => 140 + index * 70;
  const pulse = [[154, 60], [224, 54], [294, 58], [364, 50], [434, 56]];
  return `<figure class="chart">
          <svg viewBox="0 0 720 270" role="img" aria-label="${escape(c.label)}">
            <g class="chart-time">${times.map((time, index) => `<text x="${x(index)}" y="16">${time}</text>`).join("")}</g>
            <g class="chart-tick">${times.map((_, index) => `<line x1="${x(index)}" y1="24" x2="${x(index)}" y2="252"/>`).join("")}</g>
            <g class="chart-lane">${[28, 84, 140, 196].map(y => `<rect x="0.5" y="${y}" width="719" height="52"/>`).join("")}</g>
            <g class="chart-label">${c.lanes.map((lane, index) => `<text x="12" y="${58 + index * 56}">${escape(lane)}</text>`).join("")}</g>
            <polyline class="chart-line" points="${pulse.map(point => point.join(",")).join(" ")}"/>
            <g class="chart-dot">${pulse.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.5"/>`).join("")}</g>
            <rect class="chart-drug" x="150" y="96" width="270" height="12" rx="3"/>
            <text class="chart-label" x="154" y="126">${escape(c.drug)}</text>
            <rect class="chart-bolus" x="228" y="112" width="8" height="12" rx="2"/>
            <rect class="chart-bolus" x="358" y="112" width="8" height="12" rx="2"/>
            <rect class="chart-fluid" x="150" y="152" width="300" height="12" rx="3"/>
            <text class="chart-label" x="154" y="182">${escape(c.fluid)}</text>
            <circle class="chart-event" cx="152" cy="216" r="5"/>
            <text class="chart-label" x="162" y="220">${escape(c.events[0])}</text>
            <circle class="chart-event" cx="292" cy="216" r="5"/>
            <text class="chart-label" x="302" y="220">${escape(c.events[1])}</text>
            <line class="chart-now" x1="455" y1="24" x2="455" y2="252"/>
            <rect class="chart-now-tag" x="430" y="238" width="50" height="18" rx="4"/>
            <text class="chart-now-text" x="455" y="251" text-anchor="middle">${escape(c.now)}</text>
          </svg>
          <figcaption>${escape(c.caption)}</figcaption>
        </figure>`;
}

export function renderPage(locale) {
  const t = CONTENT[locale];
  const other = LOCALES.find(item => item !== locale);
  const otherPath = LOCALE_PATH[other];

  return `<!doctype html>
<html lang="${t.htmlLang}" dir="${t.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fbfbfa" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0b0e10" media="(prefers-color-scheme: dark)">
  <meta name="description" content="${escape(t.description)}">
  <meta name="robots" content="index, follow">
${alternates(locale)}
  <link rel="icon" href="/logo.png" type="image/png">
  <link rel="stylesheet" href="/styles.css">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="LOSPOR">
  <meta property="og:locale" content="${locale === "bg" ? "bg_BG" : "en_GB"}">
  <meta property="og:title" content="${escape(t.title)}">
  <meta property="og:description" content="${escape(t.ogDescription)}">
  <meta property="og:url" content="${localeUrl(locale)}">
  <meta property="og:image" content="${SITE}/logo.png">

  <title>${escape(t.title)}</title>
</head>
<body>
  <a class="skip-link" href="#main-content">${escape(t.skipToContent)}</a>

  <header class="site-header" aria-label="${escape(t.primaryNav)}">
    <div class="header-inner wrap">
      <a class="brand" href="#top" aria-label="${escape(t.brandHome)}">
        ${SYMBOL_SVG.replace('class="mark"', 'class="mark" aria-hidden="true"').replace(' role="img" aria-label="LOSPOR"', "")}
        <span>LOSPOR</span>
      </a>

      <nav class="nav-links" aria-label="${escape(t.destinationsNav)}">
        <a href="#how">${escape(t.nav.how)}</a>
        <a href="#hospitals">${escape(t.nav.hospitals)}</a>
        <a href="https://github.com/kaloyandjunow-prog">${escape(t.nav.source)}</a>
        <a class="lang-switch" href="${otherPath}" lang="${other}" hreflang="${other}" title="${escape(t.languageSwitch.hint)}">${escape(t.languageSwitch.to)}</a>
        <a class="nav-action" href="https://app.lospor.org">${escape(t.nav.signIn)}</a>
      </nav>
    </div>
  </header>

  <main id="main-content">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="wrap">
        <p class="eyebrow">${escape(t.hero.eyebrow)}</p>
        <h1 id="hero-title">${escape(t.hero.title)}</h1>
        <p class="lead">${escape(t.hero.summary)}</p>
        <p class="lead">${escape(t.hero.where)}</p>

        <div class="hero-actions">
          <a class="button button-primary" href="https://app.lospor.org">${escape(t.hero.openApp)}</a>
          <a class="button button-secondary" href="https://docs.lospor.org/self-hosting">${escape(t.hero.install)}</a>
        </div>

        ${chart(t.chart)}
      </div>
    </section>

    <section class="facts-band" aria-label="${escape(t.factsLabel)}">
      <ul class="facts wrap">
${t.facts.map(fact => `        <li><strong>${escape(fact.title)}</strong><span>${escape(fact.body)}</span></li>`).join("\n")}
      </ul>
    </section>

    <section class="section" id="how" aria-labelledby="how-title">
      <div class="wrap">
        <h2 id="how-title">${escape(t.moments.title)}</h2>
        <ol class="moments">
${t.moments.steps.map(step => `          <li>
            <span class="moment-when">${escape(step.when)}</span>
            <div>
              <h3>${escape(step.title)}</h3>
              <p>${escape(step.body)}</p>
            </div>
          </li>`).join("\n")}
        </ol>
      </div>
    </section>

    <section class="section" id="hospitals" aria-labelledby="hospitals-title">
      <div class="wrap">
        <h2 id="hospitals-title">${escape(t.forHospitals.title)}</h2>
        <div class="cards">
          <article class="card">
            <h3>${escape(t.forHospitals.hospital.title)}</h3>
            <p>${escape(t.forHospitals.hospital.body)}</p>
            <a class="text-link" href="https://docs.lospor.org/self-hosting">${escape(t.forHospitals.hospital.link)} <span aria-hidden="true">&rarr;</span></a>
          </article>
          <article class="card">
            <h3>${escape(t.forHospitals.research.title)}</h3>
            <p>${escape(t.forHospitals.research.body)}</p>
            <a class="text-link" href="https://database.lospor.org">${escape(t.forHospitals.research.link)} <span aria-hidden="true">&rarr;</span></a>
          </article>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner wrap">
      <div>
        <strong>LOSPOR</strong>
        <p>${escape(t.footer.tagline)}</p>
      </div>
      <div class="footer-links">
${t.footer.links.map(link => `        <a href="${link.href}">${escape(link.text)}</a>`).join("\n")}
      </div>
      <p class="copyright">${raw(t.footer.copyright)}</p>
    </div>
  </footer>
</body>
</html>
`;
}
