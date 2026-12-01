import puppeteer from 'puppeteer-core';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_DIR = 'C:\\Users\\AL - ELMIA\\.gemini\\antigravity\\brain\\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));

  // 1. Contact Section
  await page.evaluate(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'clean_contact_form.png') });
  console.log('✓ Saved clean_contact_form.png');

  // 2. Footer
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'clean_footer.png') });
  console.log('✓ Saved clean_footer.png');

  // 3. Calculator
  await page.evaluate(() => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'clean_calculator.png') });
  console.log('✓ Saved clean_calculator.png');

  // 4. Project Modal
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));

  const firstCard = await page.evaluateHandle(() => {
    return document.querySelector('#projects .group');
  });

  if (firstCard && firstCard.asElement()) {
    await firstCard.asElement().click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'clean_project_modal.png') });
    console.log('✓ Saved clean_project_modal.png');
  }

  await browser.close();
  console.log('Zero phone/whatsapp verification complete!');
}

run().catch(console.error);