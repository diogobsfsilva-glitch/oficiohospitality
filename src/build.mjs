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
  const src = (w) => versioned(fromPath, `img/photos/${key}-${w}.webp`);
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
  <div class="container header-inner">
    <a class="brand" href="${href(path, PAGES.home[lang])}" aria-label="Ofício Hospitality">${LOGO}</a>
    <nav class="nav" id="nav" aria-label="${lang === 'pt' ? 'Principal' : 'Main'}">
      ${link('home', t.nav.home)}
      ${link('services', t.nav.services)}
      ${link('about', t.nav.about)}
      ${link('contact', t.nav.contact)}
      <a class="lang" href="${href(path, PAGES[key][other])}" hreflang="${content[other].htmlLang}" lang="${content[other].htmlLang}" aria-label="${esc(t.otherLangName)}">${t.otherLangLabel}</a>
      <a class="btn btn-ghost btn-sm nav-cta" href="${contactUrl}">${esc(t.cta.contact)}</a>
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
  <div class="container">
    <h2 id="final-cta-title" class="reveal">${esc(c.title)}</h2>
    <p class="final-cta-text reveal">${esc(c.text)}</p>
    <dl class="contact-cols reveal">
      <div><dt>${esc(c.labels.email)}</dt><dd>${config.email ? `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>` : ph('', 'email', t)}</dd></div>
      <div><dt>${esc(c.labels.phone)}</dt><dd>${config.phone ? `<a href="tel:${esc(config.phone.replace(/\s/g, ''))}">${esc(config.phone)}</a>` : ph('', 'phone', t)}</dd></div>
      <div><dt>${esc(c.labels.whatsapp)}</dt><dd>${config.whatsapp ? `<a href="${whatsappHref(t)}" target="_blank" rel="noopener">${esc(whatsappDisplay())}</a>` : ph('', 'whatsapp', t)}</dd></div>
      <div><dt>${esc(c.labels.linkedin)}</dt><dd><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">in/diogo-fonseca-e-silva</a></dd></div>
    </dl>
    <a class="btn btn-ghost reveal" href="${href(path, PAGES.contact[lang])}#formulario">${esc(c.form)}</a>
  </div>
</section>`;
}

function footer(lang, path, withContacts = false) {
  const t = content[lang];
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a class="brand brand-footer" href="${href(path, PAGES.home[lang])}" aria-label="Ofício Hospitality">${LOGO}</a>
      <blockquote class="footer-quote"><p>“${esc(t.home.hero.quote).replace(/-/g, '\u2011')}”</p></blockquote>
      <a class="link-arrow" href="${esc(config.linkedin)}" target="_blank" rel="noopener">${esc(t.home.hero.linkedin)}</a>
      <p class="footer-line">${esc(t.footer.line)}</p>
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
    ${withContacts ? `    <div>
      <h2 class="footer-h">${esc(t.footer.contacts)}</h2>
      <ul class="footer-list">
        <li>${config.email ? `<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>` : ph('', 'email', t)}</li>
        <li>${config.phone ? `<a href="tel:${esc(config.phone.replace(/\s/g, ''))}">${esc(config.phone)}</a>` : ph('', 'phone', t)}</li>
        <li><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
      </ul>
    </div>` : ''}
  </div>
  <div class="container footer-base">
    <p>© ${YEAR} Ofício Hospitality. ${esc(t.footer.rights)}</p>
    <p><a href="${href(path, PAGES.privacy[lang])}">${esc(t.footer.privacy)}</a></p>
  </div>
</footer>`;
}

// Dados estruturados (schema.org) por página, ligados entre si por @id.
function jsonLd(lang, key) {
  const t = content[lang];
  const pt = lang === 'pt';
  const url = (k, hash = '') => `${SITE}/${PAGES[k][lang]}${hash ? `#${hash}` : ''}`;
  const ORG = `${SITE}/#org`;
  const PERSON = `${SITE}/#diogo`;
  const [street, rest] = (() => { const a = (config.company?.address || '').split(','); return [a.slice(0, 2).join(',').trim(), a.slice(2).join(',').trim()]; })();
  const postal = (rest.match(/\d{4}-\d{3}/) || [''])[0];
  const locality = rest.replace(postal, '').trim();
  const service = (it) => ({
    '@type': 'Service',
    '@id': url('services', it.id),
    name: it.title,
    description: it.intro,
    serviceType: it.title,
    url: it.id === 'luxo' ? url('luxury') : url('services', it.id),
    provider: { '@id': ORG },
    areaServed: { '@type': 'Country', name: 'Portugal' },
  });
  const org = {
    '@type': 'ProfessionalService',
    '@id': ORG,
    name: config.brand,
    legalName: config.company?.legalName,
    vatID: config.company?.nif ? `PT${config.company.nif}` : undefined,
    url: `${SITE}/`,
    logo: `${SITE}/assets/img/logo.png`,
    image: `${SITE}/assets/img/og-${lang}.png`,
    description: t.home.description,
    slogan: t.home.hero.quote,
    areaServed: [{ '@type': 'Country', name: 'Portugal' }, { '@type': 'Place', name: pt ? 'Estrangeiro' : 'Abroad' }],
    availableLanguage: ['pt-PT', 'en'],
    address: street ? { '@type': 'PostalAddress', streetAddress: street, postalCode: postal, addressLocality: locality, addressCountry: 'PT' } : undefined,
    email: config.email || undefined,
    telephone: config.phone || undefined,
    contactPoint: { '@type': 'ContactPoint', contactType: pt ? 'pedidos de proposta' : 'enquiries', email: config.email, telephone: config.phone, availableLanguage: ['pt-PT', 'en'] },
    founder: { '@id': PERSON },
    sameAs: [config.linkedin],
    knowsAbout: t.services.items.map((it) => it.title),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: t.services.h1, itemListElement: t.services.items.map((it) => ({ '@type': 'Offer', itemOffered: { '@id': url('services', it.id) } })) },
  };
  const A = t.about;
  const person = {
    '@type': 'Person',
    '@id': PERSON,
    name: config.person,
    jobTitle: A.role,
    description: A.bio.slice(0, 4).join(' '),
    image: PHOTOS.diogo ? `${SITE}/assets/img/photos/diogo-1200.webp` : undefined,
    url: url('about'),
    worksFor: { '@id': ORG },
    sameAs: [config.linkedin],
    alumniOf: { '@type': 'EducationalOrganization', name: 'INDEG-ISCTE Executive Education' },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: pt ? 'licenciatura' : 'degree', name: pt ? 'Gestão hoteleira' : 'Hotel management' },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'MBA', recognizedBy: { '@type': 'EducationalOrganization', name: 'INDEG-ISCTE Executive Education' } },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: pt ? 'curso executivo' : 'executive course', name: pt ? 'Avaliação de investimentos imobiliários' : 'Real estate investment appraisal', recognizedBy: { '@type': 'EducationalOrganization', name: 'INDEG-ISCTE Executive Education' } },
    ],
    knowsAbout: pt
      ? ['Direção de operações hoteleiras', 'Hotelaria de luxo', 'Pré-abertura e abertura de hotéis', 'Restauração e F&B', 'Controlo de custos de F&B', 'Revenue management', 'Recursos humanos', 'Aplicações de inteligência artificial para hotelaria']
      : ['Hotel operations management', 'Luxury hospitality', 'Hotel pre-opening and opening', 'Restaurants and F&B', 'F&B cost control', 'Revenue management', 'Human resources', 'Artificial intelligence applications for hospitality'],
    knowsLanguage: ['pt', 'en', 'fr'],
  };
  const page = (type, extra = {}) => ({ '@type': type, '@id': `${url(key)}#page`, url: url(key), name: t[key === 'home' ? 'home' : key]?.title, inLanguage: t.htmlLang, isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#site`, name: config.brand, url: `${SITE}/` }, about: { '@id': ORG }, ...extra });
  let graph;
  const faq = { '@type': 'FAQPage', '@id': `${url('home')}#faq`, inLanguage: t.htmlLang, mainEntity: t.home.faq.items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) };
  if (key === 'home') graph = [page('WebPage'), org, person, faq];
  else if (key === 'services') graph = [page('CollectionPage', { mainEntity: { '@type': 'ItemList', itemListElement: t.services.items.map((it, n) => ({ '@type': 'ListItem', position: n + 1, item: service(it) })) } }), org];
  else if (key === 'luxury') {
    const L = t.luxury;
    const it = t.services.items.find((x) => x.id === 'luxo');
    graph = [page('WebPage', { mainEntity: { ...service(it), description: L.intro, hasOfferCatalog: { '@type': 'OfferCatalog', name: L.h1, itemListElement: [L.lqa, L.guest, L.pricing, L.channels, L.more].map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.title } })) } } }), org];
  } else if (key === 'about') graph = [page('ProfilePage', { mainEntity: { '@id': PERSON } }), person, org];
  else if (key === 'contact') graph = [page('ContactPage', { mainEntity: { '@id': ORG } }), org];
  else graph = [page('WebPage')];
  const clean = (o) => JSON.parse(JSON.stringify(o));
  return `<script type="application/ld+json">${JSON.stringify(clean({ '@context': 'https://schema.org', '@graph': graph })).replace(/</g, '\\u003c')}</script>`;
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
<link rel="preload" href="${asset(path, 'fonts/spectral-latin-300-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset(path, 'fonts/spectral-latin-400-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${versioned(path, 'css/site.css')}">
<script>document.documentElement.classList.add('js')</script>
${jsonLd(lang, key)}
</head>
<body>
${header(lang, key, path)}
<main id="conteudo">
${body(path)}
${includeFinalCta ? finalCta(lang, path) : ''}
</main>
${footer(lang, path, !includeFinalCta)}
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
    const audience = (a, variant) => `
      <article class="audience audience-${variant} reveal">
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
        <ul>${a.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <a class="link-arrow" href="${svcHref(a.anchor)}">${esc(a.link)}</a>
      </article>`;
    return `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1>${esc(h.hero.title)}</h1>
      <p class="lead">${esc(h.hero.text)}</p>
      <div class="actions">
        <a class="btn btn-primary" href="${contactUrl}">${esc(t.cta.contact)}</a>
        <a class="btn btn-ghost" href="${svcHref()}">${esc(t.cta.services)}</a>
      </div>
    </div>
    <figure class="hero-photo" data-slot="hero" data-alt="${esc(PHOTOS['hero-restaurante'].alt[lang])}">
      ${photo(path, 'hero-restaurante', lang, { sizes: '(max-width: 960px) 100vw, 640px', eager: true })}
    </figure>
  </div>
</section>

<section class="section audiences" aria-labelledby="aud-title">
  <div class="container">
    <h2 id="aud-title" class="reveal">${esc(h.audiences.title)}</h2>
    <div class="audience-grid">
      ${audience(h.audiences.hotels, 'hotels')}
      ${audience(h.audiences.restaurants, 'restaurants')}
    </div>
  </div>
</section>

<section class="section services-overview" aria-labelledby="svc-title">
  <div class="container svc-grid">
    <div class="svc-head">
      <h2 id="svc-title" class="reveal">${esc(h.servicesTitle)}</h2>
      <p class="reveal">${esc(h.servicesText)}</p>
      <a class="link-arrow reveal" href="${svcHref()}">${esc(t.cta.allServices)}</a>
    </div>
    <ol class="svc-list">
      ${s.items.map((it) => `
      <li class="reveal">
        <a href="${svcHref(it.id)}">
          <span class="svc-title">${esc(it.title)}</span>
          <span class="svc-short">${esc(it.short)}</span>
        </a>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="section lux-teaser" aria-labelledby="lux-teaser-title">
  <div class="container lux-teaser-grid">
    <div class="lux-teaser-text reveal">
      <h2 id="lux-teaser-title">${esc(h.luxury.title)}</h2>
      <p class="lead">${esc(h.luxury.text)}</p>
      <ul class="lux-teaser-list">
        ${h.luxury.items.map((i) => `<li>${esc(i)}</li>`).join('')}
      </ul>
      <a class="btn btn-ghost" href="${href(path, PAGES.luxury[lang])}">${esc(h.luxury.link)}</a>
    </div>
    <figure class="lux-teaser-photo reveal" data-slot="luxo" data-alt="${esc(PHOTOS['quarto-hotel-retrato'].alt[lang])}">
      ${photo(path, 'quarto-hotel-retrato', lang, { sizes: '(max-width: 960px) 100vw, 560px' })}
    </figure>
  </div>
</section>

<section class="section approach" aria-labelledby="approach-title">
  <div class="container approach-grid">
    <h2 id="approach-title" class="approach-title reveal">${esc(h.approach.title)}</h2>
    <div class="principles">
      ${h.approach.principles.map((p) => `<div class="principle reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section gallery" aria-labelledby="gallery-title">
  <div class="container">
    <h2 id="gallery-title" class="reveal">${esc(h.gallery)}</h2>
    <ul class="gallery-grid">
      ${GALLERY.map((k) => `<li class="reveal">${photo(path, k, lang, { sizes: '(max-width: 640px) 50vw, (max-width: 960px) 33vw, 200px' })}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section method" aria-labelledby="method-title">
  <div class="container method-grid">
    <h2 id="method-title" class="reveal">${esc(h.method.title)}</h2>
    <ol class="steps">
      ${h.method.steps.map((st) => `<li class="step reveal"><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section faq" id="faq" aria-labelledby="faq-title">
  <div class="container faq-grid">
    <h2 id="faq-title" class="reveal">${esc(h.faq.title)}</h2>
    <div class="faq-list">
      ${h.faq.items.map((x) => `<details class="reveal"><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('')}
    </div>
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
  <div class="container">
    <h1>${esc(s.h1)}</h1>
    <p class="lead">${esc(s.intro)}</p>
    <nav class="toc" aria-label="${esc(s.h1)}">
      ${s.items.map((it) => `<a href="#${it.id}">${esc(it.title)}</a>`).join('')}
    </nav>
  </div>
</section>
${s.items.map((it, n) => `
<section class="service${n % 2 ? ' service-alt' : ''}" id="${it.id}" aria-labelledby="${it.id}-t">
  <div class="container service-layout">
    <div class="service-pane reveal">
      <h2 id="${it.id}-t">${esc(it.title)}</h2>
      <p class="service-intro">${esc(it.intro)}</p>
      <p class="service-for">${esc(s.forLabel)} ${it.tags.map((tg) => esc(s.tags[tg].toLowerCase())).join(` ${esc(s.and)} `)}</p>
    </div>
    <div class="service-body">
      <figure class="service-photo reveal" data-slot="${it.id}" data-alt="${esc(PHOTOS[SERVICE_PHOTOS[it.id]].alt[lang])}">${photo(path, SERVICE_PHOTOS[it.id], lang, { sizes: '(max-width: 960px) 100vw, 760px' })}</figure>
      <div class="service-grid">
        <div class="service-problems reveal">
          <h3>${esc(s.problems)}</h3>
          <ul>${it.problems.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        </div>
        <div class="service-includes reveal">
          <h3>${esc(s.includes)}</h3>
          <ul>${it.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          ${it.more ? `<a class="link-arrow" href="${href(path, PAGES.luxury[lang])}">${esc(it.more)}</a>` : ''}
        </div>
      </div>
    </div>
  </div>
</section>`).join('')}`;
}

function aboutBody(lang) {
  const A = content[lang].about;
  const hasPhoto = Boolean(PHOTOS.diogo);
  const [first, ...rest] = A.bio;
  return (path) => `
<section class="about">
  <div class="container about-grid">
    <div class="about-photo reveal">
      ${hasPhoto
        ? photo(path, 'diogo', lang, { sizes: '(max-width: 960px) 100vw, 480px', eager: true })
        : `<div class="about-photo-missing"><span>${esc(A.photoMissing)}</span></div>`}
    </div>
    <div class="about-text">
      <h1 class="reveal">${esc(A.name)}</h1>
      <p class="about-role reveal">${esc(A.role)}</p>
      <p class="lead about-lead reveal">${esc(first)}</p>
      <ul class="about-contacts reveal">
        ${config.email ? `<li><a href="mailto:${esc(config.email)}">${icon('envelope-simple')}${esc(config.email)}</a></li>` : ''}
        ${config.phone ? `<li><a href="tel:${esc(config.phone.replace(/\s/g, ''))}">${icon('phone')}${esc(config.phone)}</a></li>` : ''}
        <li><a href="${esc(config.linkedin)}" target="_blank" rel="noopener">${icon('linkedin-logo')}${esc(A.linkedin)}</a></li>
      </ul>
    </div>
  </div>
</section>

<section class="section about-more">
  <div class="container about-bio">
    ${rest.map((x) => `<p class="reveal">${esc(x)}</p>`).join('')}
  </div>
</section>`;
}

function luxuryBody(lang) {
  const L = content[lang].luxury;
  const sections = [L.lqa, L.guest, L.pricing, L.channels, L.more];
  return (path) => `
<section class="page-head">
  <div class="container">
    <a class="back-link" href="${href(path, PAGES.services[lang])}">${esc(content[lang].nav.services)}</a>
    <h1>${esc(L.h1)}</h1>
    <p class="lead">${esc(L.intro)}</p>
    <nav class="toc" aria-label="${esc(L.h1)}">
      ${sections.map((x) => `<a href="#${x.id}">${esc(x.title)}</a>`).join('')}
    </nav>
  </div>
</section>


<section class="section lux-problems-section" aria-labelledby="lux-problems-title">
  <div class="container">
    <div class="service-problems lux-problems reveal">
      <h2 id="lux-problems-title">${esc(L.problemsTitle)}</h2>
      <ul>${L.problems.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section lux-section" id="${L.lqa.id}" aria-labelledby="${L.lqa.id}-t">
  <div class="container lux-split">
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
  <div class="container">
    <div class="lux-guest-head">
      <div>
        <h2 id="${L.guest.id}-t" class="reveal">${esc(L.guest.title)}</h2>
        <p class="lux-text reveal">${esc(L.guest.intro)}</p>
      </div>
      <div class="lux-guest-photo reveal">${photo(path, 'rececao-luxo', lang, { sizes: '(max-width: 860px) 100vw, 420px' })}</div>
    </div>
    <ul class="expect-grid">
      ${L.guest.items.map((x) => `<li class="expect reveal"><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section lux-section" id="${L.pricing.id}" aria-labelledby="${L.pricing.id}-t">
  <div class="container lux-split lux-split-rev">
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
  <div class="container">
    <h2 id="${L.channels.id}-t" class="reveal">${esc(L.channels.title)}</h2>
    <p class="lux-text reveal">${esc(L.channels.intro)}</p>
    <div class="channel-groups">
      ${L.channels.groups.map((g) => `<div class="channel-group reveal"><h3>${esc(g.t)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>

<section class="section lux-section" id="${L.more.id}" aria-labelledby="${L.more.id}-t">
  <div class="container">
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
        <h3>${esc(c.channels[k].title)}</h3>
        <p>${esc(c.channels[k].text)}</p>
        <p class="channel-value">${value}</p>
        <a class="link-arrow" href="${url}"${extAttrs(url)}>${esc(c.channels[k].action)}</a>
      </li>`;
    return `
<section class="page-head">
  <div class="container">
    <h1>${esc(c.h1)}</h1>
    <p class="lead">${esc(c.intro)}</p>
  </div>
</section>
<section class="section contact-section">
  <div class="container contact-grid">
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
  <div class="container narrow">
    <h1>${esc(p.h1)}</h1>
    <p class="muted">${esc(p.updated)}</p>
  </div>
</section>
<section class="section prose-section">
  <div class="container narrow prose">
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
// As folhas importadas por site.css levam a impressão digital, para o browser não usar uma cópia antiga.
{
  const cssOut = join(OUT, 'assets/css/site.css');
  writeFileSync(cssOut, readFileSync(cssOut, 'utf8').replace(/@import url\("\.\/([\w-]+\.css)"\);/g,
    (m, f) => `@import url("./${f}?v=${fingerprint(`css/${f}`)}");`));
}

/* ---------------------- texto para assistentes de IA ---------------------- */
// llms.txt: resumo em Markdown simples do que a empresa faz, com ligações (https://llmstxt.org).
function llmsTxt() {
  const t = content.pt;
  const e = content.en;
  const u = (k, lang = 'pt', hash = '') => `${SITE}/${PAGES[k][lang]}${hash ? `#${hash}` : ''}`;
  const L = t.luxury;
  return `# ${config.brand}

> Consultoria em hotelaria e restauração para proprietários e investidores de hotéis e restaurantes, em Portugal e no estrangeiro. Fundada por ${config.person}. Site em português e inglês.

${t.home.hero.title} ${t.home.hero.text}

- Empresa: ${config.company.legalName}, NIF ${config.company.nif}, ${config.company.address}
- Contacto: ${config.email}; telefone e WhatsApp ${config.phone}
- Fundador: ${config.person} (${config.linkedin})
- Idiomas de trabalho: português, inglês e francês

## Serviços

${t.services.items.map((it) => `- [${it.title}](${it.id === 'luxo' ? u('luxury') : u('services', 'pt', it.id)}): ${it.short} ${it.intro}`).join('\n')}

## Hotelaria e restauração de luxo

- [${L.h1}](${u('luxury')}): ${L.intro}
${[L.lqa, L.guest, L.pricing, L.channels, L.more].map((x) => `- [${x.title}](${u('luxury', 'pt', x.id)})`).join('\n')}

## Quem somos

- [${config.person}](${u('about')}): ${t.about.bio.slice(0, 4).join(' ')}

## Como trabalhamos

${t.home.method.steps.map((st, n) => `${n + 1}. ${st.title}: ${st.text}`).join('\n')}

## Perguntas frequentes

${t.home.faq.items.map((x) => `- **${x.q}** ${x.a}`).join('\n')}

## Contacto

- [Página de contacto](${u('contact')}): ${t.contact.intro}
- Email: ${config.email}
- Telefone e WhatsApp: ${config.phone}
- LinkedIn: ${config.linkedin}

## English

- [Home](${u('home', 'en')}): ${e.home.description}
- [Services](${u('services', 'en')}): ${e.services.description}
- [Luxury](${u('luxury', 'en')}): ${e.luxury.description}
- [About](${u('about', 'en')}): ${e.about.description}
- [Contact](${u('contact', 'en')})

## Optional

- [Texto completo do site](${SITE}/llms-full.txt): todos os serviços, problemas habituais, o que inclui e a área de luxo, num só ficheiro
`;
}

// llms-full.txt: o conteúdo completo das páginas em português, em Markdown simples.
function llmsFull() {
  const t = content.pt;
  const L = t.luxury;
  const list = (a) => a.map((x) => `- ${x}`).join('\n');
  const out = [];
  out.push(`# ${config.brand}: texto completo\n\n> Consultoria em hotelaria e restauração para proprietários e investidores de hotéis e restaurantes, em Portugal e no estrangeiro. Fonte: ${SITE}/`);
  out.push(`## ${t.home.hero.title}\n\n${t.home.hero.text}\n\n«${t.home.hero.quote}»`);
  const aud = t.home.audiences;
  out.push(`## ${aud.title}\n\n### ${aud.hotels.title}\n\n${aud.hotels.text}\n\n${list(aud.hotels.items)}\n\n### ${aud.restaurants.title}\n\n${aud.restaurants.text}\n\n${list(aud.restaurants.items)}`);
  out.push(`## ${t.services.h1}\n\n${t.services.intro}`);
  for (const it of t.services.items) {
    out.push(`### ${it.title}\n\n${it.intro}\n\n${t.services.forLabel} ${it.tags.map((tg) => t.services.tags[tg].toLowerCase()).join(` ${t.services.and} `)}.\n\n**${t.services.problems}**\n\n${list(it.problems)}\n\n**${t.services.includes}**\n\n${list(it.includes)}`);
  }
  out.push(`## ${L.h1}\n\n${L.intro}\n\n**${L.problemsTitle}**\n\n${list(L.problems)}`);
  out.push(`### ${L.lqa.title}\n\n${L.lqa.text.join('\n\n')}\n\n**${L.lqa.howTitle}**\n\n${list(L.lqa.how)}\n\n${L.lqa.note}`);
  out.push(`### ${L.guest.title}\n\n${L.guest.intro}\n\n${L.guest.items.map((x) => `- **${x.t}**: ${x.d}`).join('\n')}`);
  out.push(`### ${L.pricing.title}\n\n${L.pricing.intro}\n\n${list(L.pricing.items)}`);
  out.push(`### ${L.channels.title}\n\n${L.channels.intro}\n\n${L.channels.groups.map((g) => `**${g.t}**\n\n${list(g.items)}`).join('\n\n')}`);
  out.push(`### ${L.more.title}\n\n${L.more.items.map((x) => `- **${x.t}**: ${x.d}`).join('\n')}`);
  out.push(`## ${t.home.approach.title}\n\n${t.home.approach.principles.map((p) => `- **${p.title}**: ${p.text}`).join('\n')}`);
  out.push(`## ${t.home.method.title}\n\n${t.home.method.steps.map((st, n) => `${n + 1}. **${st.title}**: ${st.text}`).join('\n')}`);
  out.push(`## ${t.home.faq.title}\n\n${t.home.faq.items.map((x) => `### ${x.q}\n\n${x.a}`).join('\n\n')}`);
  out.push(`## Quem somos: ${config.person}\n\n${t.about.role}\n\n${t.about.bio.join('\n\n')}`);
  out.push(`## Contacto\n\n${t.finalCta.text}\n\n- Email: ${config.email}\n- Telefone e WhatsApp: ${config.phone}\n- LinkedIn: ${config.linkedin}\n- Página de contacto: ${SITE}/${PAGES.contact.pt}\n- Empresa: ${config.company.legalName}, NIF ${config.company.nif}, ${config.company.address}`);
  return out.join('\n\n') + '\n';
}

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
writeFileSync(join(OUT, 'llms.txt'), llmsTxt());
writeFileSync(join(OUT, 'llms-full.txt'), llmsFull());
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Site gerado em ${OUT} (${urls.length} páginas).`);
if (missing.size) {
  console.log(`\nAinda por preencher em config.json: ${[...missing].join(', ')}`);
}
