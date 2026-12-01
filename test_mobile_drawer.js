import puppeteer from 'puppeteer-core';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Click the mobile hamburger menu button
  const menuButton = await page.$('button[aria-label="Toggle navigation menu"]');
  if (menuButton) {
    await menuButton.click();
    await new Promise(r => setTimeout(r, 600)); // wait for fade-in
    await page.screenshot({ path: 'e:/hettaf/test-results/mobile_drawer_fixed.png', fullPage: false });
    console.log('Mobile drawer screenshot taken successfully!');
  } else {
    console.error('Menu button not found!');
  }

  await browser.close();
})();
