/**
 * The landing page of Easy E-Invoice (D45, redesigned in D47, in the apps' look since D53): plain files for GitHub Pages, built by Node alone, no
 * packages. Each page is a fragment in pages/, wrapped here in the page around it; drawings/ are
 * put into the pages as they are, pictures/ are copied. The compose file and the versions are read
 * from the repository the site is in: the public one (docker-compose.yaml, releases.json with the
 * server's side only), or the private one it is written from (deploy/server/docker-compose.yaml).
 *
 *   node site/build.mjs [--out <dir>]      (default: site/out)
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = "https://oguessyky.github.io/easy-einvoice-public/";
const NAME = "Easy E-Invoice";
const REPO = "https://github.com/oguessyky/easy-einvoice-public";
const IMAGE = "ghcr.io/oguessyky/easy-einvoice-server";
const KEYWORDS = ["e-invoice", "e-invois", "MyInvois", "LHDN", "Malaysia", "receipt", "self-hosted", "Docker", "NAS", "Tailscale"];
const SHARE_PICTURE = "pictures/pc-requests.png";

/** The pages, in the order of the menu: each one's folder in the site ("" is the first page). */
const PAGES = [
  { slug: "", file: "index", menu: "Home" },
  { slug: "install/", file: "install", menu: "Install" },
  { slug: "update/", file: "update", menu: "Update and back up" },
  { slug: "troubleshooting/", file: "troubleshooting", menu: "Troubleshooting" },
  { slug: "privacy/", file: "privacy", menu: "Privacy and safety" },
  { slug: "versions/", file: "versions", menu: "Versions" },
];

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const argv = process.argv.slice(2);
const out = resolve(argv.includes("--out") ? argv[argv.indexOf("--out") + 1] : join(here, "out"));

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");

const composePath = [join(root, "docker-compose.yaml"), join(root, "deploy/server/docker-compose.yaml")].find((p) => existsSync(p));
if (!composePath) throw new Error("No docker-compose.yaml beside the site.");
const releases = JSON.parse(read(join(root, "releases.json"))).releases.filter((r) => r.server?.length);

/** One fragment: its header (a JSON comment on the first line) and its body. */
function fragment(file) {
  const text = read(join(here, "pages", `${file}.html`));
  const head = /^<!--\s*(\{[\s\S]*?\})\s*-->\n/.exec(text);
  if (!head) throw new Error(`pages/${file}.html has no header`);
  return { ...JSON.parse(head[1]), body: text.slice(head[0].length) };
}

const versions = () => releases.map((r) => `<section class="version" id="v${escape(r.version)}">
  <h2>${escape(r.version)} <span class="date">${escape(r.date)}</span></h2>
  <ul>${r.server.map((line) => `<li>${escape(line)}</li>`).join("")}</ul>
  <p class="pin">This version's image: <code>${IMAGE}:${escape(r.version)}</code></p>
</section>`).join("\n");

const structured = () => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: NAME,
  url: SITE,
  description: fragment("index").description,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Docker (Linux, amd64 and arm64)",
  softwareVersion: releases[0]?.version,
  offers: { "@type": "Offer", price: "0", priceCurrency: "MYR" },
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  image: SITE + SHARE_PICTURE,
  screenshot: [SITE + "pictures/phone-scan-choice.png", SITE + "pictures/pc-request-filled.png"],
  installUrl: SITE + "install/",
  author: { "@type": "Person", name: "oguessyky", url: "https://github.com/oguessyky" },
  inLanguage: "en",
  keywords: KEYWORDS.join(", "),
}, null, 2).replace(/</g, "\\u003c");

/** A whole page: what search engines and link previews read, the menu, the fragment, the foot. */
function page({ slug, title, description, keywords = [], body, base, current, extraHead = "" }) {
  const url = SITE + slug;
  const menu = PAGES.slice(1).map((p) => `<a href="${base}${p.slug}"${p.slug === current ? ' aria-current="page"' : ""}>${p.menu}</a>`).join("");
  const icon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const mark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="keywords" content="${escape([...KEYWORDS, ...keywords].join(", "))}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${SHARE_PICTURE}">
<meta property="og:image:alt" content="The Easy E-Invoice PC app: requests waiting on you, filled for a made-up practice merchant">
<meta property="og:locale" content="en_MY">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${SITE}${SHARE_PICTURE}">
<meta name="theme-color" content="#141a23">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}style.css">
${extraHead}</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="top"><div class="wrap">
<a class="brand" href="${base}"><span class="mark">${mark}</span><span>${NAME}</span></a>
<nav class="pages" aria-label="Pages">${menu}</nav>
<a class="button quiet small" href="${base}install/">Install</a>
<details class="menu"><summary>${icon}<span>Menu</span></summary><nav aria-label="Pages, on a phone"><a href="${base}">Home</a>${menu}</nav></details>
</div></header>
<main id="main"${slug === "" ? "" : ' class="inner"'}>
${body}
</main>
<footer class="foot"><div class="wrap">
<p><strong>${NAME}</strong> by <a href="https://github.com/oguessyky">oguessyky</a>. Licensed under the <a href="${REPO}/blob/main/LICENSE">Apache License 2.0</a>; keep the <a href="${REPO}/blob/main/NOTICE">NOTICE</a> with anything you build on it.</p>
<p><a href="${REPO}">The repository</a> · <a href="${REPO}/blob/main/PRIVACY.md">Privacy</a> · <a href="${REPO}/blob/main/TERMS.md">Terms</a> · Not affiliated with LHDN, MyInvois or any merchant.</p>
</div></footer>
</body>
</html>
`;
}

/**
 * D49: the compose file as a code block: each line its own span (numbered by the page), the notes,
 * the keys and the values to fill in coloured, and the key to put in marked. Only marks are added
 * around the text: what is copied is the file.
 */
function highlightYaml(yaml) {
  return yaml.replace(/\n$/, "").split("\n").map((raw) => {
    let line = escape(raw);
    if (/^\s*#/.test(raw)) {
      line = line.replace(/^(\s*)(#.*)$/, '$1<span class="t-c">$2</span>');
    } else {
      line = line.replace(/^(\s*)([A-Za-z_][\w.-]*):(?=\s|$)/, '$1<span class="t-k">$2</span>:');
      line = line.replace(/\$\{[^}]*\}/g, (m) => `<span class="t-v">${m}</span>`);
    }
    line = line.replace(/tskey-auth-PUT-YOURS-HERE/g, "<mark>$&</mark>");
    return `<span class="line">${line}</span>`;
  }).join("\n") + "\n";
}

/**
 * D56: a drawing twice, the wide one and one drawn for a phone's width (<name>-phone.svg): the page
 * shows the one its frame has room for. Both say the same to who listens to the page.
 */
function drawing(name) {
  const wide = read(join(here, "drawings", `${name}.svg`)).trim();
  const narrow = join(here, "drawings", `${name}-phone.svg`);
  if (!existsSync(narrow)) return wide;
  const label = /aria-label="[^"]*"/.exec(wide)[0];
  const phone = read(narrow).trim();
  return wide.replace("<svg ", '<svg class="wide" ') + "\n" + phone.replace("<svg ", `<svg class="narrow" role="img" ${label} `);
}

/** Placeholders in a fragment: the way back to the top, drawings, the compose file, the versions. */
function fill(body, base) {
  return body
    .replace(/\{\{drawing:([\w-]+)\}\}/g, (_, name) => drawing(name))
    .replace(/\{\{compose\}\}/g, () => highlightYaml(read(composePath)))
    .replace(/\{\{versions\}\}/g, versions)
    .replace(/\{\{version\}\}/g, () => escape(releases[0]?.version ?? ""))
    .replace(/\{\{base\}\}/g, base);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const p of PAGES) {
  const f = fragment(p.file);
  const base = p.slug ? "../" : "./";
  const extraHead = p.slug === "" ? `<script type="application/ld+json">\n${structured()}\n</script>\n` : "";
  mkdirSync(join(out, p.slug), { recursive: true });
  writeFileSync(join(out, p.slug, "index.html"), page({ ...f, slug: p.slug, base, current: p.slug, extraHead, body: fill(f.body, base) }));
}

// A wrong address: GitHub Pages serves this at any depth, so its links are whole addresses.
const missing = fragment("404");
writeFileSync(join(out, "404.html"), page({ ...missing, slug: "404.html", base: SITE, current: null, body: fill(missing.body, SITE) })
  .replace(`<link rel="canonical" href="${SITE}404.html">\n`, '<meta name="robots" content="noindex">\n'));

writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${SITE}${p.slug}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
writeFileSync(join(out, ".nojekyll"), "");
copyFileSync(composePath, join(out, "docker-compose.yaml"));
for (const name of ["style.css", "favicon.svg"]) copyFileSync(join(here, name), join(out, name));
mkdirSync(join(out, "pictures"), { recursive: true });
for (const name of readdirSync(join(here, "pictures"))) copyFileSync(join(here, "pictures", name), join(out, "pictures", name));

process.stdout.write(`The landing page: ${PAGES.length} pages in ${out}\n`);
