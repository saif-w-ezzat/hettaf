import puppeteer from 'puppeteer-core';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function verify() {
  const browser = await puppeteer.launch({ executablePath: edgePath, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  // Toggle to light mode
  const themeBtn = await page.$('button[aria-label="Toggle theme"]');
  if (themeBtn) {
    await themeBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Scroll down so scrolled state triggers (navbar turns white)
  await page.evaluate(() => window.scrollTo(0, 400));
  await new Promise(r => setTimeout(r, 400));

  await page.screenshot({ path: 'e:/hettaf/test-results/scrolled_light_header.png' });
  await browser.close();
}

verify().catch(console.error);
