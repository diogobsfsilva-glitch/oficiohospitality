// Gera as versões PNG do logotipo a partir dos SVG em brand/ (requer Playwright).
// Uso: node scripts/brand-png.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BRAND = path.resolve(__dirname, '../brand');
const IMG = path.resolve(__dirname, '../src/assets/img');

const jobs = [
  ['oficio-logo-tinta.svg', 'oficio-logo-tinta.png', 2000],
  ['oficio-logo-branco.svg', 'oficio-logo-branco.png', 2000],
  ['oficio-logo-dourado.svg', 'oficio-logo-dourado.png', 2000],
  ['oficio-icone.svg', 'oficio-icone.png', 1024],
];

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const render = async (svgFile, out, width) => {
    const svg = fs.readFileSync(path.join(BRAND, svgFile), 'utf8');
    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    const height = Math.round(width * h / w);
    await p.setViewportSize({ width, height });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace(/width="[^"]*" height="[^"]*"/, `width="${width}" height="${height}"`)}</body></html>`);
    await p.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width, height } });
  };
  for (const [src, out, w] of jobs) await render(src, path.join(BRAND, out), w);
  await render('oficio-icone.svg', path.join(IMG, 'apple-touch-icon.png'), 180);
  await b.close();
  console.log('PNG gerados em', BRAND);
})();
