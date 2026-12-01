import puppeteer from 'puppeteer-core';

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function findHorizontalScroll() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true
  });
  const page = await browser.newPage();

  const widths = [320, 360, 390, 412, 500, 600, 628, 700, 768, 820, 900, 1024];

  console.log("Testing horizontal scroll across different viewport widths...");

  for (const w of widths) {
    await page.setViewport({ width: w, height: 800 });
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });

    // Scroll through the entire page
    await page.evaluate(async () => {
      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 100));
      window.scrollTo(0, document.body.scrollHeight / 2);
      await new Promise(r => setTimeout(r, 100));
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise(r => setTimeout(r, 100));
    });

    const info = await page.evaluate((currW) => {
      const doc = document.documentElement;
      const body = document.body;
      const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
      const clientWidth = doc.clientWidth;
      const hasHScroll = scrollWidth > clientWidth;

      let offender = null;
      if (hasHScroll) {
        document.querySelectorAll('*').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.width > clientWidth + 2 || el.scrollWidth > clientWidth + 2) {
            if (!offender || el.scrollWidth > offender.scrollWidth) {
              offender = {
                tag: el.tagName,
                id: el.id,
                className: String(el.className).slice(0, 50),
                width: Math.round(rect.width),
                scrollWidth: el.scrollWidth,
                text: (el.innerText || '').slice(0, 30).replace(/\n/g, ' ')
              };
            }
          }
        });
      }

      return { currW, clientWidth, scrollWidth, hasHScroll, offender };
    }, w);

    if (info.hasHScroll) {
      console.log(`❌ WIDTH ${w}px -> clientWidth: ${info.clientWidth}, scrollWidth: ${info.scrollWidth} (OVERFLOW by ${info.scrollWidth - info.clientWidth}px)`);
      if (info.offender) {
        console.log(`   Offender: <${info.offender.tag}> id="${info.offender.id}" class="${info.offender.className}" (scrollWidth=${info.offender.scrollWidth}) text: "${info.offender.text}"`);
      }
    } else {
      console.log(`✅ WIDTH ${w}px -> clientWidth: ${info.clientWidth}, scrollWidth: ${info.scrollWidth} (OK)`);
    }
  }

  await browser.close();
}

findHorizontalScroll().catch(console.error);
