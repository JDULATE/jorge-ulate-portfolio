import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
const observations=[];
for(const [name,width,height] of [['desktop',1440,900],['tablet',768,1024],['mobile',390,844]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const response=await page.goto('http://127.0.0.1:4180/');
 await page.screenshot({path:`research/final-${name}-hero.png`});
 await page.locator('#doors').scrollIntoViewIfNeeded();await page.screenshot({path:`research/final-${name}-doors.png`});
 await page.getByRole('button',{name:'Abrir puerta de Software',exact:true}).click();
 await page.waitForURL('**/#/work/software');
 await page.screenshot({path:`research/final-${name}-work.png`});
 await page.getByRole('button',{name:'Ver detalles de Bot de matrícula'}).click();
 await page.screenshot({path:`research/final-${name}-project-dialog.png`});
 await page.keyboard.press('Escape');
 observations.push({name,viewport:{width,height},http:response.status(),horizontalOverflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),images:await page.locator('img').evaluateAll(images=>images.map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0}))),internalRoute:page.url()});
 await page.close();
}
await writeFile('research/visual-qa.json',JSON.stringify(observations,null,2));
await browser.close();
