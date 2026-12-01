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

  // Scroll to projects section
  await page.evaluate(() => {
    document.getElementById('projects').scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));

  // Measure card heights
  const cardHeights = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('#projects .group'));
    return cards.map((c, i) => ({
      index: i,
      height: c.getBoundingClientRect().height,
      width: c.getBoundingClientRect().width
    }));
  });

  console.log('Project Card Dimensions:', cardHeights);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'equal_cards_verified.png') });
  console.log('Screenshot saved to equal_cards_verified.png');

  await browser.close();
})();
