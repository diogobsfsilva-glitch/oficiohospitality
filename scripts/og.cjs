// Gera as imagens de partilha (LinkedIn, WhatsApp) em src/assets/img/og-pt.png e og-en.png.
// Uso: node scripts/og.cjs   (requer Playwright)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const fontDir = path.resolve(__dirname, '../src/assets/fonts');
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, f)).toString('base64')}`;
const logo = fs.readFileSync(path.resolve(__dirname, '../brand/oficio-logo-branco.svg'), 'utf8').replace(/ width="[^"]*" height="[^"]*"/, ' height="92"');
const texts = {
  pt: 'Hotéis e restaurantes mais rentáveis, do conceito à operação.',
  en: 'More profitable hotels and restaurants, from concept to operation.',
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [lang, t] of Object.entries(texts)) {
    await p.setContent(`<html><head><style>
      @font-face{font-family:C;src:url(${font('cormorant-garamond-latin-wght-normal.woff2')})}
      @font-face{font-family:S;src:url(${font('instrument-sans-latin-wght-normal.woff2')})}
      body{margin:0;width:1200px;height:630px;background:#1E3E9E;color:#F5F4EF;font-family:S;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box;
        background-image:linear-gradient(rgba(245,244,239,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(245,244,239,.08) 1px,transparent 1px);background-size:60px 60px}
      .b{font-family:C;font-size:52px;font-weight:600}.b span{font-family:S;font-size:16px;letter-spacing:.24em;margin-left:14px;font-weight:600;color:#C5CEEB}
      h1{font-family:C;font-weight:500;font-size:76px;line-height:1.05;margin:0;max-width:960px}
      p{margin:0;font-size:24px;color:#C5CEEB}</style></head>
      <body><div class="b">${logo}</div><h1>${t}</h1><p>Diogo Fonseca e Silva</p></body></html>`, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.resolve(__dirname, `../src/assets/img/og-${lang}.png`) });
  }
  await b.close();
})();
