import puppeteer from 'puppeteer-core';
import fs from 'fs';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function testUserDimensions() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true
  });
  const page = await browser.newPage();
  
  // The exact dimensions from the user's screenshot: 628 x 877
  await page.setViewport({ width: 628, height: 877, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  // Check scroll width vs client width
  const metrics = await page.evaluate(() => {
    return {
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
    };
  });

  console.log("User dimensions test (628x877):", metrics);

  const outPath = 'e:/hettaf/test-results/user_dimension_test_628.png';
  await page.screenshot({ path: outPath });

  // Also test standard iPhone (390x844)
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
  const outPath390 = 'e:/hettaf/test-results/user_dimension_test_390.png';
  await page.screenshot({ path: outPath390 });

  await browser.close();
  console.log("Screenshots captured successfully!");
}

testUserDimensions().catch(console.error);
