#!/usr/bin/env node
/*
 * Promptfolio static build.
 *
 *   node scripts/build.cjs           write index.html, category pages, privacy page, sitemap.xml, robots.txt
 *   node scripts/build.cjs --check   fail if any generated file is out of date (used by CI)
 *
 * Source of truth: js/prompts-data.js (prompts) and scripts/categories.json (category pages).
 * Every prompt is written into the HTML, so search engines and no-JS visitors see the full text.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://sandipgudle121.github.io/promptfolio/";
const REPO = "https://github.com/sandipgudle121/promptfolio";
const GA_ID = "G-WWH5ZLL6W2";
const SOCIAL_IMAGE = SITE + "assets/social/home.jpg";
const SITE_NAME = "Promptfolio";

const HOME_TITLE = "Free AI Image Prompts for Gemini & ChatGPT | Promptfolio";
const HOME_DESC = "Free, copy-ready AI image prompts for portraits, photo restoration, posters, 3D figurines and more. For Gemini, ChatGPT and other tools. No sign-up.";
const SOCIAL_DESC = "Browse a hand-curated library of copy-ready AI image-generation and photo-editing prompts.";

const checkMode = process.argv.includes("--check");
const buildDate = (process.env.BUILD_DATE || new Date().toISOString()).slice(0, 10);
const buildYear = buildDate.slice(0, 4);

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const slugify = (s) => String(s).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

function loadPrompts() {
  const code = fs.readFileSync(path.join(ROOT, "js/prompts-data.js"), "utf8");
  return vm.runInNewContext(code + "\nPROMPT_DATA");
}

const categories = JSON.parse(fs.readFileSync(path.join(__dirname, "categories.json"), "utf8"));
const prompts = loadPrompts().map((p) => ({ ...p, slug: slugify(p.title) }));

// ---------- validation ----------
(function validate() {
  const errors = [];
  const slugs = new Set();
  const names = new Set(categories.map((c) => c.name));
  for (const p of prompts) {
    for (const k of ["title", "tag", "category", "text"]) if (!p[k]) errors.push(`"${p.title || "(untitled)"}" is missing ${k}`);
    if (!names.has(p.category)) errors.push(`"${p.title}" uses unknown category "${p.category}" (add it to scripts/categories.json)`);
    if (slugs.has(p.slug)) errors.push(`Duplicate prompt title/slug: ${p.slug}`);
    slugs.add(p.slug);
    if (p.image && /[A-Z]/.test(p.image)) errors.push(`Image path must be lowercase: ${p.image}`);
  }
  for (const c of categories) {
    if (!prompts.some((p) => p.category === c.name)) errors.push(`Category "${c.name}" has no prompts`);
  }
  if (errors.length) {
    console.error("Build failed:\n - " + errors.join("\n - "));
    process.exit(1);
  }
})();

const byCategory = (name) => prompts.filter((p) => p.category === name);
const catUrl = (c) => `${SITE}${c.slug}/`;

// ---------- components ----------
function cardHtml(p, rel, idx) {
  const words = p.text.trim().split(/\s+/).length;
  const eager = idx < 3;
  const img = p.image
    ? `<img class="card-sample-image" src="${rel}${esc(p.image)}" alt="Sample AI result for the ${esc(p.title)} prompt" width="400" height="300"${idx === 0 ? ' fetchpriority="high"' : ""} loading="${eager ? "eager" : "lazy"}" decoding="async">`
    : `<span class="fallback-label">${esc(p.title)}</span>`;
  return `<article class="card" id="${p.slug}" data-category="${esc(p.category)}" data-tag="${esc(p.tag)}">
<div class="card-preview${p.image ? "" : " is-fallback"}" data-title="${esc(p.title)}">${img}</div>
<div class="card-body">
<div class="card-top"><div><h3 class="card-title"><a href="#${p.slug}">${esc(p.title)}</a></h3>${p.badge ? `<span class="prompt-badge">${esc(p.badge)}</span>` : ""}</div><span class="tag-chip">${esc(p.category)}</span></div>
${p.needsPhoto ? '<p class="card-flags"><span class="photo-chip">Needs a reference photo</span></p>' : ""}
<p class="card-text${words > 32 ? " clamp" : ""}" id="${p.slug}-text">${esc(p.text)}</p>
<button class="more-btn" type="button" aria-expanded="false" aria-controls="${p.slug}-text" hidden>Show full prompt</button>
${p.note ? `<p class="card-note"><strong>Heads-up:</strong> ${esc(p.note)}</p>` : ""}
<div class="card-foot"><span class="copy-status" role="status" aria-live="polite"></span><button class="share-btn" type="button" aria-label="Share a link to ${esc(p.title)}">Share</button><button class="copy-btn" type="button">Copy prompt</button></div>
</div>
</article>`;
}

function headerHtml({ rel, home, current }) {
  const homeHref = rel || "./";
  const nav = home
    ? `<nav class="pills category-pills" id="category-pills" aria-label="Filter by category"><button class="pill active" type="button" data-category="all" aria-pressed="true">All categories</button>${categories
        .map((c) => `<button class="pill" type="button" data-category="${esc(c.name)}" aria-pressed="false">${esc(c.name)}</button>`)
        .join("")}</nav>`
    : `<nav class="pills category-pills" aria-label="Browse by category"><a class="pill" href="${homeHref}">All prompts</a>${categories
        .map((c) => `<a class="pill"${current === c.slug ? ' aria-current="page"' : ""} href="${rel}${c.slug}/">${esc(c.name)}</a>`)
        .join("")}</nav>`;
  return `<header class="site-header">
<div class="wrap">
<a class="wordmark wordmark-link" href="${homeHref}" aria-label="Promptfolio home">Prompt<span>folio</span></a>
<button class="mobile-menu-toggle" id="mobile-menu-toggle" type="button" aria-controls="header-controls" aria-expanded="false"><span class="mobile-menu-label">Menu</span><span class="mobile-menu-icon" aria-hidden="true">☰</span></button>
<div class="header-controls" id="header-controls">
${home ? '<div class="search-box"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input id="search-input" type="search" placeholder="Search prompts" autocomplete="off" aria-label="Search prompts"></div>' : ""}
${nav}
<button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light mode" aria-pressed="false"><span class="theme-toggle-icon" aria-hidden="true">☀</span><span class="theme-toggle-label">Light mode</span></button>
</div>
</div>
</header>`;
}

function footerHtml(rel) {
  return `<footer class="site-footer">
<div class="wrap">
<span>© <span id="copyright-year">${buildYear}</span> Promptfolio · Built for GitHub Pages.</span>
<nav class="footer-links" aria-label="Footer"><a href="${rel || "./"}">Home</a><a href="${rel}privacy/">Privacy</a><a href="${REPO}/issues/new/choose">Submit a prompt</a><a href="${REPO}">GitHub</a></nav>
</div>
</footer>`;
}

function shell({ rel, title, description, canonical, robots = "index, follow", body, ld, home }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
${home ? '<meta name="google-site-verification" content="-N_-Dj66fz3mbdGaG0fupdtygIK__zcoS9yj7TGUgdE">\n' : ""}<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#15130f">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(home ? SOCIAL_DESC : description)}">
<meta property="og:image" content="${SOCIAL_IMAGE}">
<meta property="og:image:alt" content="Promptfolio — a curated library of AI image prompts">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(home ? SOCIAL_DESC : description)}">
<meta name="twitter:image" content="${SOCIAL_IMAGE}">
<link rel="icon" href="${rel}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${rel}css/styles.css">
<script>document.documentElement.classList.add("js");try{document.documentElement.dataset.theme=localStorage.getItem("promptfolio-theme")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}</script>
<noscript><style>.card-text.clamp{display:block;-webkit-line-clamp:unset;overflow:visible}</style></noscript>
${ld ? ld + "\n" : ""}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${body.header}
<main id="main">
${body.main}
</main>
${footerHtml(rel)}
<script src="${rel}js/script.js" defer></script>
</body>
</html>
`;
}

function itemList(listId, base, list) {
  return {
    "@type": "ItemList",
    "@id": listId,
    numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${base}#${p.slug}` })),
  };
}

// ---------- pages ----------
function homePage() {
  const rel = "";
  const cards = prompts.map((p, i) => cardHtml(p, rel, i)).join("\n");
  const ticker = prompts.slice(0, 8).map((p, i) => ({ label: p.title, color: i % 2 === 0 ? "#e8b94b" : "#74aa9c" }));
  const tickerHtml = ticker.concat(ticker).map((t) => `<span class="ticker-item"><span class="ticker-dot" style="background:${t.color}"></span>${esc(t.label)}</span>`).join("");
  const catLinks = categories.map((c) => `<a class="pill" href="${c.slug}/">${esc(c.name)}</a>`).join("");
  const catList = categories
    .map((c) => `<li><a href="${c.slug}/">${esc(c.h1.charAt(0).toUpperCase() + c.h1.slice(1))}</a><span>${plural(byCategory(c.name).length, "prompt", "prompts")}. ${esc(c.short)}</span></li>`)
    .join("\n");

  const main = `<section class="hero">
<div class="wrap">
<h1>Prompts for <em>AI image creation.</em></h1>
<p>A running catalog of useful image-generation prompts you can use with Gemini, ChatGPT, and other AI tools — ready to copy.</p>
<nav class="cat-links" aria-label="Browse prompt categories"><span class="cat-links-label">Browse by category</span>${catLinks}</nav>
</div>
<div class="ticker" aria-hidden="true"><div class="ticker-track" id="ticker-track">${tickerHtml}</div></div>
</section>

<div class="wrap">
<p class="results-status sr-only" id="results-status" role="status" aria-live="polite" aria-atomic="true"></p>
<p class="no-results" id="no-results">No prompts match your search. Try a different keyword or clear the filter.</p>
</div>

<section class="catalog-section" id="catalog" aria-labelledby="catalog-title">
<div class="wrap">
<div class="catalog-head">
<div class="catalog-head-left"><span class="catalog-dot"></span><h2 id="catalog-title">All prompts</h2><span class="catalog-maker">For Gemini, ChatGPT, and other AI image tools</span></div>
<span class="catalog-count" id="catalog-count">${plural(prompts.length, "prompt", "prompts")}</span>
</div>
<p class="catalog-blurb">A hand-curated selection of image-generation and photo-editing prompts, ready to copy and adapt to your preferred AI tool.</p>
<hr class="catalog-rule">
<div class="card-grid">
${cards}
</div>
</div>
</section>

<section class="info wrap" aria-label="How to use Promptfolio">
<div class="info-block">
<h2>How to use these prompts</h2>
<ol class="steps">
<li>Pick a prompt and press <strong>Copy prompt</strong>.</li>
<li>Open Gemini, ChatGPT or another image tool. If the card says it needs a reference photo, upload a clear photo first.</li>
<li>Paste the prompt and generate. Then change colors, setting or style details until it fits what you want.</li>
</ol>
<p>Results vary by tool and by photo. Read the heads-up on a card before you use an image for anything official.</p>
</div>
<div class="info-block">
<h2>Browse by category</h2>
<ul class="cat-list">
${catList}
</ul>
</div>
</section>`;

  const ld = jsonLd({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: SITE_NAME, description: HOME_DESC, inLanguage: "en" },
      { "@type": "CollectionPage", "@id": SITE + "#page", url: SITE, name: HOME_TITLE, description: HOME_DESC, isPartOf: { "@id": SITE + "#website" }, mainEntity: { "@id": SITE + "#catalog" } },
      itemList(SITE + "#catalog", SITE, prompts),
    ],
  });

  return shell({ rel, title: HOME_TITLE, description: HOME_DESC, canonical: SITE, home: true, ld, body: { header: headerHtml({ rel, home: true }), main } });
}

function categoryPage(c) {
  const rel = "../";
  const list = byCategory(c.name);
  const url = catUrl(c);
  const cards = list.map((p, i) => cardHtml(p, rel, i)).join("\n");
  const others = categories.filter((o) => o.slug !== c.slug).map((o) => `<a class="pill" href="../${o.slug}/">${esc(o.name)}</a>`).join("");
  const main = `<section class="hero hero-sub">
<div class="wrap">
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../">Promptfolio</a><span aria-hidden="true">/</span><span>${esc(c.name)}</span></nav>
<h1>${esc(c.h1)}</h1>
<p>${esc(c.intro)}</p>
<h2 class="tips-title">Tips for these prompts</h2>
<ul class="tips">${c.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</div>
</section>

<section class="catalog-section" id="catalog" aria-labelledby="catalog-title">
<div class="wrap">
<div class="catalog-head">
<div class="catalog-head-left"><span class="catalog-dot"></span><h2 id="catalog-title">${esc(c.name)} prompts</h2><span class="catalog-maker">For Gemini, ChatGPT, and other AI image tools</span></div>
<span class="catalog-count">${plural(list.length, "prompt", "prompts")}</span>
</div>
<hr class="catalog-rule">
<div class="card-grid">
${cards}
</div>
</div>
</section>

<section class="info wrap" aria-label="More categories">
<div class="info-block">
<h2>More prompt categories</h2>
<nav class="cat-links" aria-label="Other prompt categories">${others}<a class="pill" href="../">All prompts</a></nav>
</div>
</section>`;

  const ld = jsonLd({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE },
        { "@type": "ListItem", position: 2, name: c.name, item: url },
      ] },
      { "@type": "CollectionPage", "@id": url + "#page", url, name: c.title, description: c.description, isPartOf: { "@id": SITE + "#website" }, mainEntity: { "@id": url + "#catalog" } },
      itemList(url + "#catalog", url, list),
    ],
  });

  return shell({ rel, title: c.title, description: c.description, canonical: url, ld, body: { header: headerHtml({ rel, home: false, current: c.slug }), main } });
}

function privacyPage() {
  const rel = "../";
  const main = `<section class="hero hero-sub">
<div class="wrap">
<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../">Promptfolio</a><span aria-hidden="true">/</span><span>Privacy</span></nav>
<h1>Privacy</h1>
<p>Promptfolio is a static website. There are no accounts, and you never upload photos here. Prompts are copied to your clipboard in your browser.</p>
</div>
</section>
<section class="info wrap prose">
<h2>What is stored on your device</h2>
<p>Your light or dark theme choice is saved in your browser's local storage so the site can remember it. Nothing else is stored by the site.</p>
<h2>Analytics</h2>
<p>Promptfolio loads Google Analytics (measurement ID ${GA_ID}) on every visit. It records events such as which prompts are copied or shared, which categories are filtered, and the length of search terms. Google may receive standard connection information, including your IP address.</p>
<h2>Fonts and hosting</h2>
<p>Fonts load from Google Fonts, and the site is hosted on GitHub Pages. Both services may receive your IP address when your browser requests files from them.</p>
<h2>Contact</h2>
<p>Questions or removal requests: open an issue on <a href="${REPO}/issues">GitHub</a>.</p>
</section>`;
  return shell({ rel, title: "Privacy | Promptfolio", description: "How Promptfolio handles analytics, local storage and third-party services.", canonical: SITE + "privacy/", robots: "noindex, follow", body: { header: headerHtml({ rel, home: false, current: "" }), main } });
}

function sitemap() {
  const urls = [SITE, ...categories.map(catUrl)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${buildDate}</lastmod></url>`).join("\n")}\n</urlset>\n`;
}

function robots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`;
}

// ---------- write / check ----------
const outputs = new Map();
outputs.set("index.html", homePage());
for (const c of categories) outputs.set(`${c.slug}/index.html`, categoryPage(c));
outputs.set("privacy/index.html", privacyPage());
outputs.set("sitemap.xml", sitemap());
outputs.set("robots.txt", robots());

const normalize = (s) => s.replace(/\r\n/g, "\n");

if (checkMode) {
  const stale = [];
  for (const [file, content] of outputs) {
    const target = path.join(ROOT, file);
    // sitemap lastmod changes daily, so compare it without dates
    const strip = (s) => (file === "sitemap.xml" ? s.replace(/<lastmod>[^<]*<\/lastmod>/g, "") : s);
    if (!fs.existsSync(target) || strip(normalize(fs.readFileSync(target, "utf8"))) !== strip(content)) stale.push(file);
  }
  if (stale.length) {
    console.error("Generated files are out of date. Run: node scripts/build.cjs\n - " + stale.join("\n - "));
    process.exit(1);
  }
  console.log(`Build check passed: ${outputs.size} generated files are up to date.`);
} else {
  for (const [file, content] of outputs) {
    const target = path.join(ROOT, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  console.log(`Built ${outputs.size} files: ${prompts.length} prompts, ${categories.length} category pages.`);
}
