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
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Switch to English
  const langBtn = await page.$('button[title*="Language"], button[title*="تغيير اللغة"]');
  if (langBtn) {
    await langBtn.click();
    await new Promise(r => setTimeout(r, 600));
  }

  // Scroll directly to the banner element
  await page.evaluate(() => {
    const banner = document.querySelector('#communities .shadow-2xl');
    if (banner) {
      banner.scrollIntoView({ behavior: 'instant', block: 'center' });
    }
  });
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'banner_english_visible.png') });
  console.log('✓ Captured banner_english_visible.png');

  await browser.close();
})();
