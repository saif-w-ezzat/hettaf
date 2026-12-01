import puppeteer from 'puppeteer-core';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACT_DIR = 'C:\\Users\\AL - ELMIA\\.gemini\\antigravity\\brain\\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Arabic Hero with Almarai
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'almarai_hero.png') });
  console.log('✓ Captured almarai_hero.png');

  // 2. Arabic About with Almarai
  await page.evaluate(() => {
    document.getElementById('about').scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'almarai_about.png') });
  console.log('✓ Captured almarai_about.png');

  // 3. English Hero with Outfit
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  const langBtn = await page.$('button[title*="Language"], button[title*="تغيير اللغة"]');
  if (langBtn) {
    await langBtn.click();
    await new Promise(r => setTimeout(r, 600));
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'outfit_english_hero.png') });
  console.log('✓ Captured outfit_english_hero.png');

  await browser.close();
})();
