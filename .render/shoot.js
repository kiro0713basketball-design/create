const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args:['--no-sandbox','--font-render-hinting=none'] });
  const page = await browser.newPage();
  // A3 landscape at 150dpi: 420mm=2480px, 297mm=1754px
  await page.setViewport({ width: 2480, height: 1754, deviceScaleFactor: 1.6 });
  await page.goto('file:///home/user/create/board.html', { waitUntil:'networkidle0' });
  await page.pdf({ path:'/home/user/create/工事概要_加古川上滝野地区上流築堤工事.pdf', width:'420mm', height:'297mm', printBackground:true, pageRanges:'1' });
  await page.screenshot({ path:'/home/user/create/工事概要_preview.png', fullPage:false });
  await browser.close();
  console.log('done');
})();
