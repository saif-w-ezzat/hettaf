import puppeteer from 'puppeteer-core';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACTS_DIR = 'C:\\Users\\AL - ELMIA\\.gemini\\antigravity\\brain\\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea';

async function run() {
  console.log('Launching Edge via puppeteer-core to verify killer features...');
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));

  // 1. Hero with Film Trigger
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat1_hero_with_film_btn.png') });
  console.log('✓ Saved feat1_hero_with_film_btn.png');

  // 2. Click Watch Film Button
  const filmBtn = await page.evaluateHandle(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    return buttons.find(b => b.textContent.includes('فيلم الهوية') || b.textContent.includes('Watch'));
  });

  if (filmBtn && filmBtn.asElement()) {
    await filmBtn.asElement().click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat2_brand_film_modal.png') });
    console.log('✓ Saved feat2_brand_film_modal.png');

    // Close film modal
    const closeBtn = await page.evaluateHandle(() => {
      return document.querySelector('button[aria-label="Close film"]');
    });
    if (closeBtn && closeBtn.asElement()) {
      await closeBtn.asElement().click();
      await new Promise(r => setTimeout(r, 600));
    }
  }

  // 3. Bank Partners & Guarantees
  await page.evaluate(() => {
    document.getElementById('partners')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat3_bank_partners_guarantees.png') });
  console.log('✓ Saved feat3_bank_partners_guarantees.png');

  // 4. Investment Calculator
  await page.evaluate(() => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat4_investment_calculator.png') });
  console.log('✓ Saved feat4_investment_calculator.png');

  // 5. Open Project Modal and Click 2D Floor Plans tab
  await page.evaluate(() => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));

  const projectCard = await page.evaluateHandle(() => {
    return document.querySelector('#projects .group');
  });

  if (projectCard && projectCard.asElement()) {
    await projectCard.asElement().click();
    await new Promise(r => setTimeout(r, 1000));

    // Click on 2D Floor Plans tab
    const blueprintTab = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find(b => b.textContent.includes('المخططات المعمارية') || b.textContent.includes('Blueprints'));
    });

    if (blueprintTab && blueprintTab.asElement()) {
      await blueprintTab.asElement().click();
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat5_floor_plans_blueprint.png') });
      console.log('✓ Saved feat5_floor_plans_blueprint.png');
    }

    // Close project modal
    const closeProjectBtn = await page.evaluateHandle(() => {
      return document.querySelector('button[aria-label="Close modal"]');
    });
    if (closeProjectBtn && closeProjectBtn.asElement()) {
      await closeProjectBtn.asElement().click();
      await new Promise(r => setTimeout(r, 600));
    }
  }

  // 6. Mobile View (390x844) to test Floating WhatsApp & responsiveness
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'feat6_mobile_hero_floating_whatsapp.png') });
  console.log('✓ Saved feat6_mobile_hero_floating_whatsapp.png');

  await browser.close();
  console.log('🎉 All verification screenshots captured successfully!');
}

run().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});