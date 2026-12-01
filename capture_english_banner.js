import puppeteer from 'puppeteer-core';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox']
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

  // Scroll to banner image
  await page.evaluate(() => {
    const banner = document.querySelector('#communities img[alt="Hettaf Lifestyle"]');
    if (banner) banner.scrollIntoView({ block: 'center' });
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: 'C:/Users/AL - ELMIA/.gemini/antigravity/brain/9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea/english_banner_text.png' });
  console.log('✓ Captured banner text in English!');

  await browser.close();
})();
