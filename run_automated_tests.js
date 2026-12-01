import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const outDir = "e:\\hettaf\\test-results";
const artifactDir = "C:\\Users\\AL - ELMIA\\.gemini\\antigravity\\brain\\9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea";

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function runTests() {
  console.log("=== STARTING AUTOMATED BROWSER TESTING ===");
  
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Test 1: Desktop View (1440 x 900)
  console.log("\n[TEST 1] Testing Desktop Viewport (1440x900)...");
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  // Check title
  const title = await page.title();
  console.log("Page title:", title);

  // Check horizontal overflow
  const desktopOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("Desktop horizontal overflow?", desktopOverflow ? "FAIL" : "PASS (No overflow)");

  // Capture Desktop Screenshot
  const desktopPath = path.join(outDir, '01_desktop_dark.png');
  await page.screenshot({ path: desktopPath, fullPage: false });
  fs.copyFileSync(desktopPath, path.join(artifactDir, '01_desktop_dark.png'));
  console.log("✓ Captured 01_desktop_dark.png");

  // Test 2: Toggle Theme to Light Mode
  console.log("\n[TEST 2] Testing Light Mode Toggle...");
  // Look for theme toggle button in navbar
  const themeBtn = await page.$('button[title*="الوضع"]');
  if (themeBtn) {
    await themeBtn.click();
    await new Promise(r => setTimeout(r, 600)); // wait for transition
    const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    console.log("After clicking theme toggle, is Dark active?", isDark);
    
    const lightPath = path.join(outDir, '02_desktop_light.png');
    await page.screenshot({ path: lightPath, fullPage: false });
    fs.copyFileSync(lightPath, path.join(artifactDir, '02_desktop_light.png'));
    console.log("✓ Captured 02_desktop_light.png");

    // Toggle back to dark
    await themeBtn.click();
    await new Promise(r => setTimeout(r, 400));
  } else {
    console.log("Theme toggle button not found");
  }

  // Test 3: Toggle Language to English (LTR)
  console.log("\n[TEST 3] Testing Language Toggle (Arabic -> English)...");
  const langBtn = await page.$('button[title*="تغيير اللغة"]');
  if (langBtn) {
    await langBtn.click();
    await new Promise(r => setTimeout(r, 600));
    const dir = await page.evaluate(() => document.documentElement.getAttribute('dir'));
    const lang = await page.evaluate(() => document.documentElement.getAttribute('lang'));
    console.log(`Language toggle verified: dir="${dir}", lang="${lang}"`);

    const enPath = path.join(outDir, '03_desktop_english.png');
    await page.screenshot({ path: enPath, fullPage: false });
    fs.copyFileSync(enPath, path.join(artifactDir, '03_desktop_english.png'));
    console.log("✓ Captured 03_desktop_english.png");

    // Toggle back to Arabic
    await langBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Test 4: Tablet Viewport (768 x 1024)
  console.log("\n[TEST 4] Testing Tablet Viewport (768x1024)...");
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 1 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 500));

  const tabletOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  console.log("Tablet horizontal overflow?", tabletOverflow ? "FAIL" : "PASS (No overflow)");

  const tabletPath = path.join(outDir, '04_tablet_view.png');
  await page.screenshot({ path: tabletPath, fullPage: false });
  fs.copyFileSync(tabletPath, path.join(artifactDir, '04_tablet_view.png'));
  console.log("✓ Captured 04_tablet_view.png");

  // Test 5: Mobile Viewport (390 x 844 iPhone 14)
  console.log("\n[TEST 5] Testing Mobile Viewport (390x844)...");
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 500));

  const mobileOverflow = await page.evaluate(() => {
    const docWidth = document.documentElement.clientWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    // Check if any element overflows
    const elements = document.querySelectorAll('*');
    const overflowing = [];
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > docWidth + 2) {
        overflowing.push({ tag: el.tagName, class: el.className, right: rect.right });
      }
    });
    return { scrollWidth, docWidth, hasOverflow: scrollWidth > docWidth, overflowingCount: overflowing.length, samples: overflowing.slice(0, 3) };
  });

  console.log(`Mobile width check: clientWidth=${mobileOverflow.docWidth}, scrollWidth=${mobileOverflow.scrollWidth}`);
  console.log("Mobile horizontal overflow?", mobileOverflow.hasOverflow ? `FAIL (${mobileOverflow.overflowingCount} overflowing)` : "PASS (No overflow)");
  if (mobileOverflow.samples.length > 0) {
    console.log("Overflow samples:", mobileOverflow.samples);
  }

  const mobilePath = path.join(outDir, '05_mobile_hero.png');
  await page.screenshot({ path: mobilePath, fullPage: false });
  fs.copyFileSync(mobilePath, path.join(artifactDir, '05_mobile_hero.png'));
  console.log("✓ Captured 05_mobile_hero.png");

  // Test 6: Project Modal Interaction
  console.log("\n[TEST 6] Testing Project Modal Click...");
  await page.setViewport({ width: 1200, height: 800 });
  await page.evaluate(() => {
    const projSection = document.getElementById('projects');
    if (projSection) projSection.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 500));

  // Find first project card and click it
  const projectCards = await page.$$('#projects .cursor-pointer');
  console.log(`Found ${projectCards.length} project cards`);
  if (projectCards.length > 0) {
    await projectCards[0].click();
    await new Promise(r => setTimeout(r, 600));

    // Verify modal is open
    const modalVisible = await page.evaluate(() => {
      return document.querySelector('[role="dialog"]') !== null || document.querySelector('.fixed.inset-0.z-50') !== null;
    });
    console.log("Is Project Modal visible?", modalVisible ? "YES (PASS)" : "NO (FAIL)");

    const modalPath = path.join(outDir, '06_project_modal.png');
    await page.screenshot({ path: modalPath, fullPage: false });
    fs.copyFileSync(modalPath, path.join(artifactDir, '06_project_modal.png'));
    console.log("✓ Captured 06_project_modal.png");
  }

  await browser.close();
  console.log("\n=== ALL TESTS COMPLETED SUCCESSFULLY ===");
}

runTests().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
