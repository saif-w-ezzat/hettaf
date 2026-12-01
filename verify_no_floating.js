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
  
  // 1. Desktop Check
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'desktop_no_floating_whatsapp.png') });
  console.log('✓ Captured desktop_no_floating_whatsapp.png');

  // 2. Mobile Check
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'mobile_no_floating_whatsapp.png') });
  console.log('✓ Captured mobile_no_floating_whatsapp.png');

  await browser.close();
}

run().catch(console.error);