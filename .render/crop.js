const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ args:['--no-sandbox','--font-render-hinting=none'] });
  const p = await b.newPage();
  await p.setViewport({ width:2480, height:1754, deviceScaleFactor:2 });
  await p.goto('file:///home/user/create/board.html', { waitUntil:'networkidle0' });
  await p.screenshot({ path:'/home/user/create/.render/crop_left.png', clip:{x:0,y:60,width:760,height:1200} });
  await p.screenshot({ path:'/home/user/create/.render/crop_efforts.png', clip:{x:760,y:760,width:1720,height:560} });
  await b.close(); console.log('ok');
})();
