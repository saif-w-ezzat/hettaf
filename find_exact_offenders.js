import puppeteer from 'puppeteer-core';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function findOverflow() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

  const offenders = await page.evaluate(() => {
    const list = [];
    const docWidth = document.documentElement.clientWidth;
    const all = document.querySelectorAll('*');
    all.forEach(el => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      if (rect.width > docWidth + 1 || el.scrollWidth > docWidth + 1) {
        list.push({
          tag: el.tagName,
          id: el.id,
          class: el.className,
          rectWidth: Math.round(rect.width),
          scrollWidth: el.scrollWidth,
          text: (el.innerText || '').slice(0, 40)
        });
      }
    });
    return list;
  });

  console.log("Offending elements with width > 390:");
  offenders.slice(0, 15).forEach((o, i) => {
    console.log(`[${i+1}] <${o.tag}> id="${o.id}" class="${o.class.slice(0, 50)}..." width=${o.rectWidth} scrollWidth=${o.scrollWidth}`);
    console.log(`    text: "${o.text.trim()}"`);
  });

  await browser.close();
}

findOverflow().catch(console.error);
