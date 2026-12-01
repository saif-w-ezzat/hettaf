import puppeteer from 'puppeteer-core';
import fs from 'fs';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function verifyLanguageButton() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true
  });
  const page = await browser.newPage();
  
  // Mobile viewport
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  // Toggle to light mode
  const themeBtn = await page.$('button[aria-label="Toggle theme"]');
  if (themeBtn) {
    await themeBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Scroll down so scrolled state triggers (navbar turns white)
  await page.evaluate(() => window.scrollTo(0, 300));
  await new Promise(r => setTimeout(r, 400));

  // Get language button styles and text
  const btnInfo = await page.evaluate(() => {
    // find mobile lang button
    const btns = Array.from(document.querySelectorAll('header button'));
    const langBtn = btns.find(b => b.innerText.includes('EN') || b.innerText.includes('عربي'));
    if (!langBtn) return null;
    const style = window.getComputedStyle(langBtn);
    return {
      text: langBtn.innerText,
      color: style.color,
      backgroundColor: style.backgroundColor,
      borderColor: style.borderColor,
      opacity: style.opacity
    };
  });

  console.log("Language Button computed styles in Light Mode (Scrolled):", btnInfo);

  // Capture header screenshot
  const headerPath = 'e:/hettaf/test-results/verified_lang_btn_light.png';
  await page.screenshot({ path: headerPath, clip: { x: 0, y: 0, width: 390, height: 100 } });
  console.log("Captured screenshot of header:", headerPath);

  await browser.close();
}

verifyLanguageButton().catch(console.error);
