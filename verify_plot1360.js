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

  // 1. Scroll to Projects
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'plot1360_card_showcase.png') });
  console.log('✓ Saved plot1360_card_showcase.png');

  // 2. Click on the first card (Plot 1360)
  const firstCard = await page.evaluateHandle(() => {
    const cards = Array.from(document.querySelectorAll('#projects .group'));
    return cards[0];
  });

  if (firstCard && firstCard.asElement()) {
    await firstCard.asElement().click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'plot1360_modal_details.png') });
    console.log('✓ Saved plot1360_modal_details.png');

    // Click 2D Floor Plans tab
    const blueprintTab = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find(b => b.textContent.includes('المخططات المعمارية') || b.textContent.includes('Blueprints'));
    });

    if (blueprintTab && blueprintTab.asElement()) {
      await blueprintTab.asElement().click();
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'plot1360_modal_blueprint.png') });
      console.log('✓ Saved plot1360_modal_blueprint.png');
    }
  }

  await browser.close();
  console.log('Verification completed!');
}

run().catch(console.error);