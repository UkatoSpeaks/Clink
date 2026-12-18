import puppeteer from 'puppeteer-core';
const [mode, out] = [process.argv[2], process.argv[3]];
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--allow-file-access-from-files'] });
const pg = await b.newPage();
await pg.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
await pg.goto('file://' + process.cwd() + '/scene.html?t=0');
await pg.evaluate(() => document.fonts.ready);
const times = mode === 'stills' ? [1.5, 3.6, 6.5, 7.9, 10.7, 12.6, 15, 16.8] : Array.from({ length: 18 * 30 }, (_, i) => i / 30);
for (const [i, t] of times.entries()) {
  await pg.evaluate((t) => render(t), t);
  await pg.screenshot({ path: `${out}/${String(i).padStart(4, '0')}.png` });
}
await b.close();
