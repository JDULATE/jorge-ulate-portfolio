import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('portada, puertas, proyectos y navegación atrás',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/');await expect(page.getByRole('heading',{name:/Hola, soy Jorge/})).toBeVisible();
 await page.waitForTimeout(1600);
 await expect(page.locator('.hero-portrait')).toHaveJSProperty('naturalWidth',1000);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:`research/portfolio-${info.project.name}.png`,fullPage:false});
 await page.getByRole('link',{name:/Explorar mi trabajo/}).click();
 await expect(page.getByRole('heading',{name:/Cada puerta/})).toBeVisible();
 await page.getByRole('button',{name:'Abrir puerta de Software',exact:true}).click();
 await expect(page).toHaveURL(/#\/work\/software$/);
 await expect(page.getByRole('heading',{name:'Desarrollo de software.',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Ver detalles de SIAM · Analítica museal'}).click();
 await expect(page.getByRole('dialog')).toBeVisible();
 await expect(page.getByRole('dialog').getByRole('link',{name:/Ver el repositorio en GitHub/})).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();
 await page.goBack();await expect(page.getByRole('heading',{name:/Hola, soy Jorge/})).toBeVisible();
 expect(errors).toEqual([]);
});
test('diálogo 3D, teclado, contacto, tema y movimiento',async({page},info)=>{
 await page.goto('/');await page.waitForTimeout(1600);
 const ability=page.getByRole('button',{name:/Mi tarjeta de habilidades/});
 await ability.click();await expect(page.getByRole('dialog')).toBeVisible();
 await page.getByRole('button',{name:'Girar tarjeta'}).click();
 await expect(page.getByRole('button',{name:'Ver frente'})).toHaveAttribute('aria-pressed','true');
 for(let i=0;i<5;i++){await page.keyboard.press('Tab');expect(await page.evaluate(()=>Boolean(document.activeElement?.closest('dialog')))).toBeTruthy();}
 await page.screenshot({path:`research/skills-${info.project.name}.png`});
 await page.keyboard.press('Escape');await expect(ability).toBeFocused();
 await page.getByRole('button',{name:'Conversemos',exact:true}).click();
 await expect(page.getByRole('dialog').getByRole('link',{name:/LinkedIn/})).toHaveAttribute('href','https://www.linkedin.com/in/jorge-ulate-03210b424/');
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Activar tema oscuro'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 await page.getByRole('button',{name:'Pausar movimiento'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-motion','off');
 await page.reload();await expect(page.locator('html')).toHaveAttribute('data-motion','off');
});
test('accesibilidad AA en portada, proyecto, contacto y tarjeta',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('html')).toHaveAttribute('data-motion','off');
 const audit=()=>new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
 expect((await audit()).violations).toEqual([]);
 await page.getByRole('button',{name:/Mi tarjeta de habilidades/}).click();expect((await audit()).violations).toEqual([]);
 await page.getByRole('button',{name:'Girar tarjeta'}).click();expect((await audit()).violations).toEqual([]);
 await page.keyboard.press('Escape');await page.getByRole('button',{name:'Conversemos',exact:true}).click();expect((await audit()).violations).toEqual([]);
 await page.keyboard.press('Escape');await page.goto('/#/work/automation');expect((await audit()).violations).toEqual([]);
 await page.getByRole('button',{name:'Activar tema oscuro'}).click();expect((await audit()).violations).toEqual([]);
});
test('menú móvil y cuatro especialidades',async({page},info)=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 if(info.project.name!=='desktop'){
  await page.getByRole('button',{name:'Abrir menú'}).click();
  await expect(page.getByRole('navigation',{name:'Navegación móvil'})).toBeVisible();
  await page.getByRole('navigation',{name:'Navegación móvil'}).getByRole('link',{name:'Mi historia'}).click();
 }else await page.getByRole('navigation',{name:'Principal'}).getByRole('link',{name:'Mi historia'}).click();
 await expect(page).toHaveURL(/#\/story$/);await expect(page.getByRole('heading',{name:/Todo empieza/})).toBeVisible();
 for(const id of ['software','it','automation','ai']){
  await page.goto(`/#/work/${id}`);await expect(page.locator('.project-feature, .fact-list').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
});
