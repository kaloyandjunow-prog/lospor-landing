import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { SYMBOL_SVG } from "../brand.mjs";

/**
 * questionnaire.lospor.org: the patient questionnaire, a separate site with
 * its own Worker (wrangler.questionnaire.jsonc). Nothing links to it; a
 * patient reaches it only from the QR code a hospital hangs in the ward, which
 * carries the hospital's questions after "#". Opened without one, it shows the
 * LOSPOR mark and nothing else.
 *
 * Unlike the landing page it runs script, but it cannot send anything:
 * connect-src and form-action are 'none'. The answers stay in the phone's
 * browser until the doctor scans them from the screen.
 */

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "questionnaire");
const output = join(root, "dist-questionnaire");

const files = ["answers.js", "app.js", "config.js", "flags.js", "questions.js", "ui-text.js", "style.css"];

const html = `<!doctype html>
<html lang="bg">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>LOSPOR</title>
  <link rel="stylesheet" href="/style.css">
  <script type="module" src="/app.js"></script>
</head>
<body>
  <div id="app" class="logo-only"></div>
  <template id="mark">${SYMBOL_SVG}</template>
</body>
</html>
`;

const headers = `/*
  Cache-Control: no-cache
  Content-Security-Policy: default-src 'none'; base-uri 'none'; connect-src 'none'; font-src 'none'; form-action 'none'; frame-ancestors 'none'; img-src 'self' data: blob:; manifest-src 'none'; object-src 'none'; script-src 'self'; style-src 'self'; worker-src 'none'; upgrade-insecure-requests
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=(), usb=()
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-Robots-Tag: noindex, nofollow
`;

await rm(output, { force: true, recursive: true });
await mkdir(output, { recursive: true });
for (const file of files) await cp(join(source, file), join(output, file));
await cp(join(root, "node_modules", "qrcode-generator", "dist", "qrcode.mjs"), join(output, "qrcode.mjs"));
await writeFile(join(output, "index.html"), html, "utf8");
await writeFile(join(output, "_headers"), headers, "utf8");
await writeFile(join(output, "robots.txt"), "User-agent: *\nDisallow: /\n", "utf8");
console.log(`Built the questionnaire (${files.length + 1} scripts and styles) in dist-questionnaire/`);
