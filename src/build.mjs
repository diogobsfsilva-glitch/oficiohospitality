// Gera o site estático em /dist a partir de content.mjs e config.json.
// Uso:  node src/build.mjs            -> dist/ (URLs limpos, para produção)
//       node src/build.mjs --preview  -> dist-preview/ (links explícitos para index.html)

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { content, PAGES } from './content.mjs';
import { PHOTOS, SERVICE_PHOTOS, GALLERY } from './images.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PREVIEW = process.argv.includes('--preview');
const OUT = join(ROOT, PREVIEW ? 'dist-preview' : 'dist');
const config = JSON.parse(readFileSync(join(ROOT, 'config.json'), 'utf8'));
const SITE = config.siteUrl.replace(/\/$/, '');
const YEAR = new Date().getFullYear();

/* ----------------------------- helpers ------------------------------ */

const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ICONS = Object.fromEntries(
  readdirSync(join(ROOT, 'src/assets/icons')).map((f) => [
    f.replace('.svg', ''),
    readFileSync(join(ROOT, 'src/assets/icons', f), 'utf8')
      .replace('<svg ', '<svg class="icon" aria-hidden="true" focusable="false" '),
  ]),
);
const icon = (name) => ICONS[name] || '';

// Logotipo (proposta A) em contornos, a herdar a cor do texto para funcionar em fundo claro, azul e no modo escuro.
const LOGO = readFileSync(join(ROOT, 'brand/oficio-logo-tinta.svg'), 'utf8')
  .trim()
  .replace(/ width="([^"]*)" height="([^"]*)"/, (m, w, h) => ` width="${Math.round(w * 52 / h)}" height="52"`)
  .replace(' role="img" aria-label="Ofício Hospitality"', ' aria-hidden="true" focusable="false"')
  .replace(/<title>.*?<\/title>/, '')
  .replace('fill="#15171C"', 'fill="currentColor"')
  .replace('<svg ', '<svg class="logo" ');

// Caminho relativo entre duas páginas (funciona em qualquer servidor ou pasta).
function href(fromPath, toPath, hash = '') {
  const depth = fromPath.split('/').filter(Boolean).length;
  const prefix = depth ? '../'.repeat(depth) : './';
  let target = toPath;
  if (PREVIEW) target += 'index.html';
  const url = (prefix === './' && target) ? target : prefix + target;
  return (url || './') + (hash ? `#${hash}` : '');
}
// Impressão digital do conteúdo: muda o endereço sempre que o ficheiro muda, para o browser não usar uma cópia antiga.
const fingerprint = (file) => createHash('sha256').update(readFileSync(join(ROOT, 'src/assets', file))).digest('hex').slice(0, 10);
const versioned = (fromPath, file) => `${asset(fromPath, file)}?v=${fingerprint(file)}`;
const asset = (fromPath, file) => {
  const depth = fromPath.split('/').filter(Boolean).length;
  return (depth ? '../'.repeat(depth) : '') + 'assets/' + file;
};

// Fotografia responsiva em WebP, com tamanho reservado para não haver saltos ao carregar.
function photo(fromPath, key, lang, { sizes = '100vw', eager = false, cls = 'photo' } = {}) {
  const p = PHOTOS[key];
  if (!p) throw new Error(`Fotografia desconhecida: ${key}`);
  const [rw, rh] = p.ratio;
  const src = (w) => asset(fromPath, `img/photos/${key}-${w}.webp`);
  const big = p.widths[p.widths.length - 1];
  return `<img class="${cls}" src="${src(p.widths[0])}" srcset="${p.widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${big}" height="${Math.round(big * rh / rw)}" alt="${esc(p.alt[lang])}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
}

const missing = new Set();
function ph(value, key, t) {
  if (value) return esc(value);
  missing.add(key);
  return `<span class="ph">[${esc(t.placeholder)}: ${esc(key)}]</span>`;
}

const whatsappHref = (t) => config.whatsapp
  ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t.contact.whatsappMessage)}`
  : '#';
// Número de WhatsApp legível: usa o telefone se for o mesmo número, senão +indicativo.
const whatsappDisplay = () => {
  const wa = config.whatsapp.replace(/\D/g, '');
  return config.phone && config.phone.replace(/\D/g, '') === wa ? config.phone : `+${wa}`;
};
const isExternal = (url) => /^https?:/.test(url);
const extAttrs = (url) => (isExternal(url) ? ' target="_blank" rel="noopener"' : '');

/* ----------------------------- layout ------------------------------- */

function header(lang, key, path) {
  const t = content[lang];
  const other = lang === 'pt' ? 'en' : 'pt';
  const current = key === 'luxury' ? 'services' : key; // o luxo é uma página dentro de Serviços
  const link = (k, label) => `<a href="${href(path, PAGES[k][lang])}"${k === current ? ' aria-current="page"' : ''}>${esc(label)}</a>`;
  const contactUrl = href(path, PAGES.contact[lang]);
  return `
<a class="skip" href="#conteudo">${esc(t.skip)}</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="${href(path, PAGES.home[lang])}" aria-label="Ofício Hospitality">${LOGO}</a>
    <nav class="nav" id="nav" aria-label="${lang === 'pt' ? 'Principal' : 'Main'}">
      ${link('home', t.nav.home)}
      ${link('services', t.nav.services)}
      ${link('about', t.nav.about)}
      ${link('contact', t.nav.contact)}
      <a class="lang" href="${href(path, PAGES[key][other])}" hreflang="${content[other].htmlLang}" lang="${content[other].htmlLang}" aria-label="${esc(t.otherLangName)}">${t.otherLangLabel}</a>
      <a class="btn btn-primary btn-sm nav-cta" href="${contactUrl}">${esc(t.cta.contact)}</a>
    </nav>
    <button class="nav-toggle" type="button" aria-controls="nav" aria-expanded="false" data-open-label="${esc(t.nav.menu)}" data-close-label="${esc(t.nav.close)}">
      <span class="nav-toggle-open">${icon('list')}</span><span class="nav-toggle-close">${icon('x')}</span>
      <span class="sr-only">${esc(t.nav.menu)}</span>
    </button>
  </div>
</header>`;
}

function finalCta(lang, path) {
  const t = content[lang];
  const c = t.finalCta;
  return `
<section class="final-cta" aria-labelledby="final-cta-title">
  <div class="wrap">
    <p class="eyebrow reveal">${esc(c.eyebrow)}</p>
    <h2 id="final-cta-title" class="reveal">${esc(c.title)}</h2>
    <p class="final-cta-text reveal">${esc(c.text)}</p>
    <dl class="contact-cols reveal">
      <div><dt>${esc(c.labels.email)}</dt><dd>${config.email ? `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>` : ph('', 'email', t)}</dd></div>
      <div><dt>${esc(c.labels.whatsapp)}</dt><dd>${config.whatsapp ? `<a href="${whatsappHref(t)}" target="_blank" rel="noopener">${esc(whatsappDisplay())}</a>` : ph('', 'whatsapp', t)}</dd></div>
      <div><dt>${esc(c.labels.linkedin)}</dt><dd><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">in/diogo-fonseca-e-silva</a></dd></div>
    </dl>
    <a class="btn btn-ghost reveal" href="${href(path, PAGES.contact[lang])}#formulario">${esc(c.form)}${icon('arrow-right')}</a>
  </div>
</section>`;
}

function footer(lang, path) {
  const t = content[lang];
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand brand-footer" href="${href(path, PAGES.home[lang])}" aria-label="Ofício Hospitality">${LOGO}</a>
      <p class="footer-sig">${esc(t.signature)}</p>
      <p>${esc(t.footer.line)}</p>
    </div>
    <div>
      <h2 class="footer-h">${esc(t.footer.pages)}</h2>
      <ul class="footer-list">
        <li><a href="${href(path, PAGES.home[lang])}">${esc(t.nav.home)}</a></li>
        <li><a href="${href(path, PAGES.services[lang])}">${esc(t.nav.services)}</a></li>
        <li><a href="${href(path, PAGES.about[lang])}">${esc(t.nav.about)}</a></li>
        <li><a href="${href(path, PAGES.contact[lang])}">${esc(t.nav.contact)}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-h">${esc(t.footer.contacts)}</h2>
      <ul class="footer-list">
        <li>${config.email ? `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>` : ph('', 'email', t)}</li>
        <li>${config.phone ? `<a href="tel:${esc(config.phone.replace(/\s/g, ''))}">${esc(config.phone)}</a>` : ph('', 'phone', t)}</li>
        <li><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">${icon('linkedin-logo')}LinkedIn</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${YEAR} Ofício Hospitality. ${esc(t.footer.rights)}</p>
    <p><a href="${href(path, PAGES.privacy[lang])}">${esc(t.footer.privacy)}</a></p>
  </div>
</footer>`;
}

function jsonLd(lang) {
  const t = content[lang];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: config.brand,
    url: `${SITE}/${PAGES.home[lang]}`,
    description: t.home.description,
    areaServed: 'PT',
    knowsLanguage: ['pt', 'en', 'fr'],
    founder: {
      '@type': 'Person',
      name: config.person,
      sameAs: [config.linkedin],
      jobTitle: lang === 'pt' ? 'Consultor em hotelaria e restauração' : 'Hospitality and restaurant consultant',
    },
    serviceType: t.services.items.map((s) => s.title),
  };
  if (config.email) data.email = config.email;
  if (config.phone) data.telephone = config.phone;
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function page({ lang, key, title, description, body, includeFinalCta = true }) {
  const t = content[lang];
  const path = PAGES[key][lang];
  const urlPt = `${SITE}/${PAGES[key].pt}`;
  const urlEn = `${SITE}/${PAGES[key].en}`;
  const self = lang === 'pt' ? urlPt : urlEn;
  const og = `${SITE}/assets/img/og-${lang}.png`;
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="pt-PT" href="${urlPt}">
<link rel="alternate" hreflang="en" href="${urlEn}">
<link rel="alternate" hreflang="x-default" href="${urlPt}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ofício Hospitality">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${self}">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#161616">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${versioned(path, 'img/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${versioned(path, 'img/apple-touch-icon.png')}">
<link rel="preload" href="${asset(path, 'fonts/cormorant-garamond-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset(path, 'fonts/instrument-sans-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${versioned(path, 'css/site.css')}">
<script>document.documentElement.classList.add('js')</script>
${key === 'home' ? jsonLd(lang) : ''}
</head>
<body>
${header(lang, key, path)}
<main id="conteudo">
${body(path)}
${includeFinalCta ? finalCta(lang, path) : ''}
</main>
${footer(lang, path)}
<script src="${versioned(path, 'js/site.js')}" defer></script>
</body>
</html>
`;
}

/* ------------------------------ pages ------------------------------- */

function homeBody(lang) {
  const t = content[lang];
  const h = t.home;
  const s = t.services;
  return (path) => {
    const contactUrl = href(path, PAGES.contact[lang]);
    const svcHref = (anchor) => href(path, PAGES.services[lang], anchor);
    const audience = (a, variant, img) => `
      <article class="audience audience-${variant} reveal">
        <div class="audience-photo">${photo(path, img, lang, { sizes: '(max-width: 860px) 100vw, 600px' })}</div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
        <ul>${a.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <a class="link-arrow" href="${svcHref(a.anchor)}">${esc(a.link)}${icon('arrow-right')}</a>
      </article>`;
    return `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy">
      <h1>${esc(h.hero.title)}</h1>
      <p class="hero-kicker">${esc(h.hero.kicker)}</p>
      <p class="lead">${esc(h.hero.text)}</p>
    </div>
    <dl class="hero-facts">
      ${h.hero.facts.map((f) => `<div><dt>${esc(f.n)}</dt><dd>${esc(f.t)}</dd></div>`).join('')}
    </dl>
    <div class="actions">
      <a class="btn btn-primary" href="${contactUrl}">${esc(t.cta.contact)}${icon('arrow-right')}</a>
      <a class="btn btn-ghost" href="${svcHref()}">${esc(t.cta.services)}</a>
    </div>
  </div>
</section>

<section class="section audiences" aria-labelledby="aud-title">
  <div class="wrap">
    <p class="eyebrow reveal">${esc(h.eyebrows.audiences)}</p>
    <h2 id="aud-title" class="reveal">${esc(h.audiences.title)}</h2>
    <div class="audience-grid">
      ${audience(h.audiences.hotels, 'hotels', 'quarto-lencol')}
      ${audience(h.audiences.restaurants, 'restaurants', 'mesa-restaurante')}
    </div>
  </div>
</section>

<section class="section services-overview" aria-labelledby="svc-title">
  <div class="wrap svc-grid">
    <div class="svc-head">
      <p class="eyebrow reveal">${esc(h.eyebrows.services)}</p>
      <h2 id="svc-title" class="reveal">${esc(h.servicesTitle)}</h2>
      <p class="reveal">${esc(h.servicesText)}</p>
      <a class="link-arrow reveal" href="${svcHref()}">${esc(t.cta.allServices)}${icon('arrow-right')}</a>
    </div>
    <ol class="svc-list">
      ${s.items.map((it) => `
      <li class="reveal">
        <a href="${svcHref(it.id)}">
          <span class="svc-title">${esc(it.title)}</span>
          <span class="svc-short">${esc(it.short)}</span>
          ${icon('arrow-up-right')}
        </a>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="section lux-teaser" aria-labelledby="lux-teaser-title">
  <div class="wrap lux-teaser-grid">
    <div class="reveal">
      <p class="eyebrow">${esc(h.eyebrows.luxury)}</p>
      <h2 id="lux-teaser-title">${esc(h.luxury.title)}</h2>
      <p>${esc(h.luxury.text)}</p>
      <a class="btn btn-light" href="${href(path, PAGES.luxury[lang])}">${esc(h.luxury.link)}${icon('arrow-right')}</a>
    </div>
    <ul class="lux-teaser-list">
      ${h.luxury.items.map((i) => `<li class="reveal">${esc(i)}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section approach" aria-labelledby="approach-title">
  <div class="wrap approach-grid">
    <div>
      <p class="eyebrow reveal">${esc(h.eyebrows.approach)}</p>
      <h2 id="approach-title" class="approach-title reveal">${esc(h.approach.title)}</h2>
    </div>
    <div class="principles">
      ${h.approach.principles.map((p) => `<div class="principle reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="quote-band" aria-label="${esc(h.hero.quote)}">
  <div class="wrap">
    <blockquote class="reveal"><p>“${esc(h.hero.quote)}”</p></blockquote>
    <a class="link-arrow reveal" href="${esc(config.linkedin)}" target="_blank" rel="noopener">${esc(h.hero.linkedin)}${icon('arrow-up-right')}</a>
  </div>
</section>

<section class="section gallery" aria-labelledby="gallery-title">
  <div class="wrap">
    <p class="eyebrow reveal">${esc(h.eyebrows.gallery)}</p>
    <h2 id="gallery-title" class="reveal">${esc(h.gallery)}</h2>
    <ul class="gallery-grid">
      ${GALLERY.map((k) => `<li class="reveal">${photo(path, k, lang, { sizes: '(max-width: 560px) 50vw, (max-width: 860px) 33vw, 190px' })}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section method" aria-labelledby="method-title">
  <div class="wrap">
    <p class="eyebrow reveal">${esc(h.eyebrows.method)}</p>
    <h2 id="method-title" class="reveal">${esc(h.method.title)}</h2>
    <ol class="steps">
      ${h.method.steps.map((st) => `<li class="step reveal"><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`).join('')}
    </ol>
  </div>
</section>
`;
  };
}

function servicesBody(lang) {
  const t = content[lang];
  const s = t.services;
  return (path) => `
<section class="page-head">
  <div class="wrap">
    <h1>${esc(s.h1)}</h1>
    <p class="lead">${esc(s.intro)}</p>
    <nav class="toc" aria-label="${esc(s.h1)}">
      ${s.items.map((it) => `<a href="#${it.id}">${esc(it.title)}</a>`).join('')}
    </nav>
  </div>
</section>
${s.items.map((it) => `
<section class="service" id="${it.id}" aria-labelledby="${it.id}-t">
  <div class="wrap">
    <div class="service-top">
      <div class="service-head reveal">
        <p class="tags">${it.tags.map((tg) => `<span>${esc(s.tags[tg])}</span>`).join('')}</p>
        <h2 id="${it.id}-t">${esc(it.title)}</h2>
        <p class="service-intro">${esc(it.intro)}</p>
      </div>
      <div class="service-photo reveal">${photo(path, SERVICE_PHOTOS[it.id], lang, { sizes: '(max-width: 860px) 100vw, 520px' })}</div>
    </div>
    <div class="service-grid">
      <div class="service-problems reveal">
        <h3>${esc(s.problems)}</h3>
        <ul>${it.problems.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </div>
      <div class="service-includes reveal">
        <h3>${esc(s.includes)}</h3>
        <ul>${it.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        ${it.more ? `<a class="link-arrow" href="${href(path, PAGES.luxury[lang])}">${esc(it.more)}${icon('arrow-right')}</a>` : ''}
      </div>
    </div>
  </div>
</section>`).join('')}`;
}

function aboutBody(lang) {
  const A = content[lang].about;
  const hasPhoto = Boolean(PHOTOS.diogo);
  return (path) => `
<section class="about">
  <div class="wrap about-grid">
    <div class="about-photo reveal">
      ${hasPhoto
        ? photo(path, 'diogo', lang, { sizes: '(max-width: 860px) 100vw, 480px', eager: true })
        : `<div class="about-photo-missing"><span>${esc(A.photoMissing)}</span></div>`}
    </div>
    <div class="about-text">
      <p class="about-kicker reveal">${esc(A.kicker)}</p>
      <h1 class="reveal">${esc(A.name)}</h1>
      <p class="about-role reveal">${esc(A.role)}</p>
      <ul class="about-contacts reveal">
        ${config.email ? `<li><a href="mailto:${esc(config.email)}">${icon('envelope-simple')}${esc(config.email)}</a></li>` : ''}
        ${config.phone ? `<li><a href="tel:${esc(config.phone.replace(/\s/g, ''))}">${icon('phone')}${esc(config.phone)}</a></li>` : ''}
        <li><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">${icon('linkedin-logo')}${esc(A.linkedin)}</a></li>
      </ul>
      <div class="about-bio reveal">
        ${A.bio.map((x) => `<p>${esc(x)}</p>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section about-facts" aria-labelledby="about-facts-title">
  <div class="wrap">
    <h2 id="about-facts-title" class="reveal">${esc(A.factsTitle)}</h2>
    <dl class="facts">
      ${A.facts.map((f) => `<div class="fact reveal"><dt>${esc(f.n)}</dt><dd>${esc(f.t)}</dd></div>`).join('')}
    </dl>
  </div>
</section>`;
}

function luxuryBody(lang) {
  const L = content[lang].luxury;
  const sections = [L.lqa, L.guest, L.pricing, L.channels, L.more];
  return (path) => `
<section class="page-head">
  <div class="wrap">
    <a class="back-link" href="${href(path, PAGES.services[lang])}">${icon('arrow-left')}${esc(content[lang].nav.services)}</a>
    <h1>${esc(L.h1)}</h1>
    <p class="lead">${esc(L.intro)}</p>
    <nav class="toc" aria-label="${esc(L.h1)}">
      ${sections.map((x) => `<a href="#${x.id}">${esc(x.title)}</a>`).join('')}
    </nav>
  </div>
</section>


<section class="section lux-problems-section" aria-labelledby="lux-problems-title">
  <div class="wrap">
    <div class="service-problems lux-problems reveal">
      <h2 id="lux-problems-title" class="lux-kicker">${esc(L.problemsTitle)}</h2>
      <ul>${L.problems.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section lux-section" id="${L.lqa.id}" aria-labelledby="${L.lqa.id}-t">
  <div class="wrap lux-split">
    <div class="reveal">
      <h2 id="${L.lqa.id}-t">${esc(L.lqa.title)}</h2>
      ${L.lqa.text.map((x) => `<p class="lux-text">${esc(x)}</p>`).join('')}
    </div>
    <div class="service-includes reveal">
      <h3>${esc(L.lqa.howTitle)}</h3>
      <ul>${L.lqa.how.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <p class="lux-note">${esc(L.lqa.note)}</p>
    </div>
  </div>
</section>

<section class="section lux-section lux-guest" id="${L.guest.id}" aria-labelledby="${L.guest.id}-t">
  <div class="wrap">
    <div class="lux-guest-head">
      <div>
        <h2 id="${L.guest.id}-t" class="reveal">${esc(L.guest.title)}</h2>
        <p class="lux-text reveal">${esc(L.guest.intro)}</p>
      </div>
      <div class="lux-guest-photo reveal">${photo(path, 'vinho', lang, { sizes: '(max-width: 860px) 100vw, 420px' })}</div>
    </div>
    <ul class="expect-grid">
      ${L.guest.items.map((x) => `<li class="expect reveal"><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section lux-section" id="${L.pricing.id}" aria-labelledby="${L.pricing.id}-t">
  <div class="wrap lux-split lux-split-rev">
    <div class="reveal">
      <h2 id="${L.pricing.id}-t">${esc(L.pricing.title)}</h2>
      <p class="lux-text">${esc(L.pricing.intro)}</p>
    </div>
    <ol class="pricing-list">
      ${L.pricing.items.map((i) => `<li class="reveal">${esc(i)}</li>`).join('')}
    </ol>
  </div>
</section>

<section class="section lux-section lux-channels" id="${L.channels.id}" aria-labelledby="${L.channels.id}-t">
  <div class="wrap">
    <h2 id="${L.channels.id}-t" class="reveal">${esc(L.channels.title)}</h2>
    <p class="lux-text reveal">${esc(L.channels.intro)}</p>
    <div class="channel-groups">
      ${L.channels.groups.map((g) => `<div class="channel-group reveal"><h3>${esc(g.t)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>

<section class="section lux-section" id="${L.more.id}" aria-labelledby="${L.more.id}-t">
  <div class="wrap">
    <h2 id="${L.more.id}-t" class="reveal">${esc(L.more.title)}</h2>
    <dl class="more-list">
      ${L.more.items.map((x) => `<div class="reveal"><dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd></div>`).join('')}
    </dl>
  </div>
</section>`;
}

function contactBody(lang) {
  const t = content[lang];
  const c = t.contact;
  const f = c.form;
  return (path) => {
    const wa = whatsappHref(t);
    const mail = config.email ? `mailto:${config.email}` : '#';
    const channel = (k, ic, url, value) => `
      <li class="channel reveal">
        <span class="channel-icon">${icon(ic)}</span>
        <h2>${esc(c.channels[k].title)}</h2>
        <p>${esc(c.channels[k].text)}</p>
        <p class="channel-value">${value}</p>
        <a class="link-arrow" href="${url}"${extAttrs(url)}>${esc(c.channels[k].action)}${icon('arrow-right')}</a>
      </li>`;
    return `
<section class="page-head">
  <div class="wrap">
    <h1>${esc(c.h1)}</h1>
    <p class="lead">${esc(c.intro)}</p>
  </div>
</section>
<section class="section contact-section">
  <div class="wrap contact-grid">
    <ul class="channels">
      ${channel('phone', 'phone', config.phone ? `tel:${config.phone.replace(/\s/g, '')}` : '#', ph(config.phone, 'phone', t))}
      ${channel('whatsapp', 'whatsapp-logo', wa, config.whatsapp ? esc(whatsappDisplay()) : ph('', 'whatsapp', t))}
      ${channel('email', 'envelope-simple', mail, ph(config.email, 'email', t))}
    </ul>

    <form class="contact-form reveal" id="formulario" novalidate
      data-endpoint="${esc(config.formEndpoint)}"
      data-email="${esc(config.email)}"
      data-subject="${esc(f.subject)}"
      data-msg-sending="${esc(f.sending)}"
      data-msg-success="${esc(f.success)}"
      data-msg-mailto="${esc(f.mailtoNote)}"
      data-msg-error="${esc(f.error)}"
      data-msg-required="${esc(f.required)}"
      data-msg-email="${esc(f.invalidEmail)}"
      data-msg-consent="${esc(f.consentRequired)}">
      <h2>${esc(f.title)}</h2>
      <div class="field">
        <label for="f-name">${esc(f.name)}</label>
        <input id="f-name" name="name" type="text" autocomplete="name" required>
        <p class="field-error" id="f-name-err"></p>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="f-email">${esc(f.email)}</label>
          <input id="f-email" name="email" type="email" autocomplete="email" required>
          <p class="field-error" id="f-email-err"></p>
        </div>
        <div class="field">
          <label for="f-phone">${esc(f.phone)} <span class="optional">(${esc(f.optional)})</span></label>
          <input id="f-phone" name="phone" type="tel" autocomplete="tel">
          <p class="field-error" id="f-phone-err"></p>
        </div>
      </div>
      <fieldset class="field">
        <legend>${esc(f.type)}</legend>
        <div class="choices">
          ${f.types.map((x, i) => `<label class="choice"><input type="radio" name="type" value="${esc(x)}"${i === 0 ? ' checked' : ''}><span>${esc(x)}</span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset class="field">
        <legend>${esc(f.stage)}</legend>
        <div class="choices">
          ${f.stages.map((x, i) => `<label class="choice"><input type="radio" name="stage" value="${esc(x)}"${i === 0 ? ' checked' : ''}><span>${esc(x)}</span></label>`).join('')}
        </div>
      </fieldset>
      <div class="field">
        <label for="f-message">${esc(f.message)}</label>
        <p class="field-help" id="f-message-help">${esc(f.messageHelp)}</p>
        <textarea id="f-message" name="message" rows="6" required aria-describedby="f-message-help"></textarea>
        <p class="field-error" id="f-message-err"></p>
      </div>
      <div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="field">
        <label class="consent"><input type="checkbox" name="consent" id="f-consent" required><span>${esc(f.consent)} <a href="${href(path, PAGES.privacy[lang])}">${esc(f.consentLink)}</a>.</span></label>
        <p class="field-error" id="f-consent-err"></p>
      </div>
      <input type="hidden" name="language" value="${lang}">
      <button class="btn btn-primary" type="submit">${esc(f.submit)}</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
  };
}

function privacyBody(lang) {
  const t = content[lang];
  const p = t.privacy;
  const co = config.company;
  const company = co.legalName
    ? `${esc(co.legalName)}${co.nif ? `, NIF ${esc(co.nif)}` : ''}${co.address ? `, ${esc(co.address)}` : ''}.`
    : ph('', 'company.legalName / nif / address', t);
  const email = config.email ? `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>` : ph('', 'email', t);
  return () => `
<section class="page-head">
  <div class="wrap narrow">
    <h1>${esc(p.h1)}</h1>
    <p class="muted">${esc(p.updated)}</p>
  </div>
</section>
<section class="section prose-section">
  <div class="wrap narrow prose">
    ${p.sections.map((sec) => `<h2>${esc(sec.h)}</h2>${sec.p.map((x) => `<p>${esc(x).replace('{company}', company).replace('{email}', email)}</p>`).join('')}`).join('')}
  </div>
</section>`;
}

/* ------------------------------ build ------------------------------- */

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), {
  recursive: true,
  filter: (src) => !src.includes(`${join('assets', 'icons')}`),
});

const builders = {
  home: (l) => ({ title: content[l].home.title, description: content[l].home.description, body: homeBody(l) }),
  services: (l) => ({ title: content[l].services.title, description: content[l].services.description, body: servicesBody(l) }),
  about: (l) => ({ title: content[l].about.title, description: content[l].about.description, body: aboutBody(l) }),
  luxury: (l) => ({ title: content[l].luxury.title, description: content[l].luxury.description, body: luxuryBody(l) }),
  contact: (l) => ({ title: content[l].contact.title, description: content[l].contact.description, body: contactBody(l), includeFinalCta: false }),
  privacy: (l) => ({ title: content[l].privacy.title, description: content[l].privacy.description, body: privacyBody(l), includeFinalCta: false }),
};

const urls = [];
for (const lang of ['pt', 'en']) {
  for (const key of Object.keys(PAGES)) {
    const html = page({ lang, key, ...builders[key](lang) });
    const dir = join(OUT, PAGES[key][lang]);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
    urls.push(`${SITE}/${PAGES[key][lang]}`);
  }
}

writeFileSync(join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Site gerado em ${OUT} (${urls.length} páginas).`);
if (missing.size) {
  console.log(`\nAinda por preencher em config.json: ${[...missing].join(', ')}`);
}
