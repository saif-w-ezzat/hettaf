import puppeteer from 'puppeteer-core';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function audit() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true
  });
  const page = await browser.newPage();
  
  // Set standard iPhone 12/13/14 viewport: 390x844
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  // Scroll down to the bottom to trigger any lazy elements or layout shifts
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 300;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 50);
    });
  });

  // Evaluate after full scroll
  const auditResult = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const winWidth = window.innerWidth;
    const clientWidth = doc.clientWidth;
    const scrollWidth = doc.scrollWidth;

    const offenders = [];
    document.querySelectorAll('*').forEach((el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      // In RTL, check if rect.left < 0 or rect.right > clientWidth or el.scrollWidth > clientWidth
      if (rect.right > clientWidth + 1 || rect.left < -1 || el.scrollWidth > clientWidth + 1) {
        offenders.push({
          tagName: el.tagName,
          id: el.id,
          className: el.className ? String(el.className).slice(0, 80) : '',
          rectLeft: Math.round(rect.left),
          rectRight: Math.round(rect.right),
          rectWidth: Math.round(rect.width),
          scrollWidth: el.scrollWidth,
          text: (el.innerText || '').slice(0, 30).replace(/\n/g, ' ')
        });
      }
    });

    return {
      winWidth,
      clientWidth,
      scrollWidth,
      bodyScrollWidth: body.scrollWidth,
      offendersCount: offenders.length,
      offenders: offenders.slice(0, 20)
    };
  });

  console.log("=== FULL SCROLL AUDIT RESULT ===");
  console.log(`window.innerWidth: ${auditResult.winWidth}`);
  console.log(`doc.clientWidth:   ${auditResult.clientWidth}`);
  console.log(`doc.scrollWidth:   ${auditResult.scrollWidth}`);
  console.log(`body.scrollWidth:  ${auditResult.bodyScrollWidth}`);
  console.log(`Offenders count:   ${auditResult.offendersCount}`);
  
  if (auditResult.offendersCount > 0) {
    console.log("\nTop offending elements causing horizontal scroll / shift:");
    auditResult.offenders.forEach((o, i) => {
      console.log(`[${i+1}] <${o.tagName}> id="${o.id}" class="${o.className}"`);
      console.log(`    left=${o.rectLeft}, right=${o.rectRight}, width=${o.rectWidth}, scrollWidth=${o.scrollWidth}`);
      console.log(`    preview text: "${o.text}"`);
    });
  }

  // Take screenshot of mobile view scrolled to top
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: 'e:/hettaf/test-results/audit_mobile_top.png' });

  // Take full page screenshot
  await page.screenshot({ path: 'e:/hettaf/test-results/audit_mobile_full.png', fullPage: true });

  await browser.close();
}

audit().catch(console.error);
