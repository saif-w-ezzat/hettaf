import puppeteer from 'puppeteer-core';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--window-size=1440,900']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Switch to English
  const langBtn = await page.$('button[title*="Language"], button[title*="تغيير اللغة"]');
  if (langBtn) {
    await langBtn.click();
    await new Promise(r => setTimeout(r, 600));
  }

  // Scroll to communities
  await page.evaluate(() => {
    document.getElementById('communities').scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));

  const info = await page.evaluate(() => {
    const sec = document.getElementById('communities');
    const container = sec.querySelector('.container-luxury');
    const cards = Array.from(sec.querySelectorAll('.grid > div'));
    const banner = sec.querySelector('.aspect-\\[21\\/9\\], [class*="min-h-[260px]"]');
    return {
      sectionWidth: sec.getBoundingClientRect().width,
      containerRect: container ? container.getBoundingClientRect() : null,
      cardsCount: cards.length,
      bannerRect: banner ? banner.getBoundingClientRect() : null,
      bannerText: banner ? banner.innerText : null
    };
  });

  console.log('LTR Communities Info:', JSON.stringify(info, null, 2));

  // Screenshot full section
  const secElement = await page.$('#communities');
  if (secElement) {
    await secElement.screenshot({ path: 'C:/Users/AL - ELMIA/.gemini/antigravity/brain/9c5afb7c-bc9c-49fc-8dfe-50de6d1ee1ea/full_communities_ltr.png' });
    console.log('Saved full_communities_ltr.png');
  }

  await browser.close();
})();
