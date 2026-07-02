import puppeteer from 'puppeteer-core';
import { execSync } from 'child_process';

// Get Chrome executable path
const chromePath = execSync('which google-chrome-stable').toString().trim();

async function run() {
  const browser = await puppeteer.launch({ 
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const page = await browser.newPage();
  
  await page.goto("https://019dba32-2af0-7fe0-b286-e4e95b44ebdd.arena.site/", { waitUntil: 'networkidle0', timeout: 60000 });
  
  // get iframe element 
  const elementHandle = await page.$('iframe#preview-iframe');
  const frame = await elementHandle.contentFrame();
  
  const text = await frame.evaluate(() => document.body.innerText);
  console.log("TEXT:", text);

  await browser.close();
}

run().catch(e => {
    console.error(e);
    process.exit(1);
});
