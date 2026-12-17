import { chromium } from 'playwright';
import { readFile,writeFile } from 'node:fs/promises';
// Browser encoding optimizes the generated cutout without changing its appearance.
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
const page=await browser.newPage();
const bytes=await readFile('research/portrait-cutout.png');
const webp=await page.evaluate(async data=>{const img=new Image();img.src=`data:image/png;base64,${data}`;await img.decode();const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=1000;canvas.getContext('2d').drawImage(img,0,0,1000,1000);return canvas.toDataURL('image/webp',.88).split(',')[1];},bytes.toString('base64'));
await writeFile('public/portrait.webp',Buffer.from(webp,'base64'));
await browser.close();
