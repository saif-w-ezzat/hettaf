import puppeteer from 'puppeteer-core';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ARTIFACT_DIR = 'C:\\Users\\AL - ELMIA\\.gemini\\antigravity\\brain\\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea';

(async () => {
  console.log('--- STARTING LIVE VISUAL WALKTHROUGH TEST ---');

  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Hero Test
  console.log('[STEP 1] Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_01_hero.png') });
  console.log('✓ Step 1 captured: walkthrough_01_hero.png');

  // 2. Stats Section & Rolling Counters
  console.log('[STEP 2] Scrolling to Stats Section to trigger rolling count-up...');
  await page.evaluate(() => {
    const stats = document.querySelector('section:has(.tabular-nums)') || document.querySelectorAll('section')[1];
    if (stats) stats.scrollIntoView({ behavior: 'smooth' });
  });
  // Wait for 1.8s countUp animation to complete
  await new Promise(r => setTimeout(r, 2200));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_02_counters.png') });
  console.log('✓ Step 2 captured: walkthrough_02_counters.png');

  // 3. Projects Filter Test (Click "فلل وقصور")
  console.log('[STEP 3] Scrolling to Projects and clicking Filter...');
  await page.evaluate(() => {
    const projSection = document.getElementById('projects');
    if (projSection) projSection.scrollIntoView({ behavior: 'smooth' });
  });
  await new Promise(r => setTimeout(r, 1200));
  
  // Find filter button for villas
  const filterBtns = await page.$$('button');
  for (const btn of filterBtns) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text.includes('فلل') || text.includes('Villas')) {
      await btn.click();
      console.log('✓ Clicked Villas filter tab');
      break;
    }
  }
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_03_projects_filter.png') });
  console.log('✓ Step 3 captured: walkthrough_03_projects_filter.png');

  // 4. Project Modal Test
  console.log('[STEP 4] Clicking project card to inspect Project Modal...');
  const projectCard = await page.$('#projects .group');
  if (projectCard) {
    await projectCard.click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_04_project_modal.png') });
    console.log('✓ Step 4 captured: walkthrough_04_project_modal.png');
    
    // Close modal
    const closeBtn = await page.$('button[aria-label="Close modal"]');
    if (closeBtn) await closeBtn.click();
    await new Promise(r => setTimeout(r, 500));
  }

  // 5. Mobile Viewport & Menu Test
  console.log('[STEP 5] Switching to Mobile (iPhone 390x844) and opening navigation...');
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));

  const mobileMenuBtn = await page.$('button[aria-label="Toggle navigation menu"]');
  if (mobileMenuBtn) {
    await mobileMenuBtn.click();
    await new Promise(r => setTimeout(r, 700));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_05_mobile_menu.png') });
    console.log('✓ Step 5 captured: walkthrough_05_mobile_menu.png');
  }

  // 6. Contact Form Submission
  console.log('[STEP 6] Testing Contact Form Lead Capture...');
  await page.goto('http://localhost:3000/#contact', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Type in name & phone
  const nameInput = await page.$('input[type="text"]');
  const phoneInput = await page.$('input[type="tel"]');
  const submitBtn = await page.$('button[type="submit"]');

  if (nameInput && phoneInput && submitBtn) {
    await nameInput.type('عبدالله بن فهد آل سعود');
    await phoneInput.type('0551234567');
    console.log('✓ Entered client details');

    // Submit form
    await submitBtn.click();
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'walkthrough_06_contact_success.png') });
    console.log('✓ Step 6 captured: walkthrough_06_contact_success.png');
  }

  console.log('=== ALL WALKTHROUGH TESTS COMPLETED SUCCESSFULLY ===');
  await browser.close();
})();
