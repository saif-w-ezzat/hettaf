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

  // Scroll to contact form
  await page.evaluate(() => {
    document.getElementById('contact').scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 600));

  // Fill form
  await page.type('input[placeholder="الاسم الكريم"]', 'عبدالله بن فهد آل سعود');
  await page.type('input[type="tel"]', '0551234567');
  
  // Click submit
  const submitBtn = await page.$('form button[type="submit"]');
  if (submitBtn) {
    await submitBtn.click();
    console.log('Submitted form, waiting for success state...');
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_06_contact_success.png') });
    console.log('✓ Captured contact success state screenshot!');
  }

  await browser.close();
})();
