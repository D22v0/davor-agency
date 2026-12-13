import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
const baseURL=process.env.BASE_URL || 'http://127.0.0.1:4173'
const browser=await chromium.launch({channel:'chrome',headless:true})
const page=await browser.newPage({baseURL,reducedMotion:'reduce'})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.setDefaultTimeout(4000)
mkdirSync('.test',{recursive:true})
const check=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url()+' '+page.viewportSize().width)
try {
 for(const width of [1440,390,1024,320,360,768,1200]){
   await page.setViewportSize({width,height:960})
   for(const path of ['/','/produtos','/produtos/pre-treino-energy','/contato']){
     await page.goto(path)
     await page.evaluate(()=>document.fonts.ready)
     await page.evaluate(async()=>{
       await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
     })
     await check()
     if(path==='/'){
       const data=await page.evaluate(()=> {
         const rect=s=>document.querySelector(s).getBoundingClientRect()
         return [rect('main').width,rect('.photo').width,rect('.photo').height,rect('.intro').y<=rect('.photo').y,...['.cats','.grid'].map(s=>getComputedStyle(document.querySelector(s)).gridTemplateColumns.split(' ').length)]
       })
       console.log(width,data)
       assert.equal(data[0],Math.min(1280,width-(width>=1024?80:width>=768?48:32)))
       assert.equal(data[4],width>=1024?6:width>=768?4:2)
       assert.equal(data[5],width>=1200?4:width>=768?3:width>=360?2:1)
       assert(data[3])
       const lines=await page.locator('.intro h1').evaluate(el=>el.offsetHeight/parseFloat(getComputedStyle(el).lineHeight))
       assert(lines<3.1,'Título muito longo em '+width)
       await page.screenshot({path:`.test/home-${width}.png`})
     }
     if(width===390||width===1440)await page.screenshot({path:`.test/${path.replaceAll('/','-')}${width}.png`,fullPage:true})
     await page.addStyleTag({content:'html{font-size:200%}'})
     await page.evaluate(()=>{const h=document.querySelector('.card h3');if(h) h.textContent='Suplemento alimentar de nome muito longo para conferir quebras de linha'})
     if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))errors.push('200% '+width+' '+path)
   }
 }
 await page.setViewportSize({width:390,height:840})
 await page.goto('/')
 await page.keyboard.press('Tab')
 assert(await page.locator('.skip').evaluate(n=>n===document.activeElement))
 await page.click('#open')
 await page.keyboard.press('Escape')
 assert(await page.locator('#open').evaluate(n=>n===document.activeElement))
 await page.click('a[href="/produtos?categoria=creatina"]')
 assert.equal(await page.locator('.card').count(),3)
 await page.click('#toggle')
 await page.selectOption('[name=marca]','Norte')
 assert.equal(await page.locator('.card').count(),1)
 await page.fill('#busca','WHEY')
 assert(await page.isVisible('#empty'))
 await page.click('#empty button')
 for(const term of ['magnesio','MAGNÉSIO']){
   await page.fill('#busca',term)
   assert.equal(await page.locator('.card').count(),1)
 }
 await page.fill('#busca','')
 await page.selectOption('[name=ordem]','za')
 const first=await page.locator('.card h3').first().innerText()
 await page.click('.pages button:last-child')
 assert.equal(await page.locator('.card').count(),4)
 await page.reload()
 assert.equal(await page.locator('.card').count(),4)
 await page.goBack()
 assert.equal(await page.locator('.card h3').first().innerText(),first)
 await page.goto('/produtos?pagina=555')
 assert(page.url().endsWith('pagina=2'))
 await page.goto('/produtos?pagina=-1')
 assert(page.url().endsWith('/produtos'))
 await page.click('a[href="/produtos/pre-treino-energy"]')
 await page.selectOption('[name=variant]','1')
 const msg=new URL(await page.locator('#inquiry a:visible').getAttribute('href'))
 assert.equal(msg.hostname,'wa.me')
 assert.match(msg.searchParams.get('text'),/Pré-treino Energy.*Frutas amarelas.*Vortex Nutrition/)
 assert.equal((await page.goto('/produtos/slug-invalido')).status(),404)
 assert.deepEqual(errors,[])
 console.log('OK')
} finally {await browser.close()}
