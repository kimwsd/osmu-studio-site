import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const origin='http://127.0.0.1:3001';
const industries={clinic:'병의원',legal:'법률',b2b:'B2B',b2c:'B2C'};
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,height] of [[390,844],[1440,900]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
  let posts=0;
  await context.route('**/*',route=>{
   const req=route.request(), u=new URL(req.url());
   if(u.origin!==origin)return route.abort();
   if(req.method()==='GET'||req.method()==='HEAD')return route.continue();
   if(u.pathname!=='/api/page-check')return route.abort();
   posts++;
   return posts===1?route.fulfill({status:503,json:{error:'QA retry'}}):route.fulfill({json:{url:'https://example.com/',checks:[{state:'확인',name:'QA',detail:'ok'}]}});
  });
  const page=await context.newPage();
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const headings=[];
  for(const path of ['/','/about/','/contact/','/work/','/pricing/','/free-audit/','/services/website/','/services/geo/',...Object.keys(industries).map(i=>'/solutions/'+i+'/'),'/tools/audit/']){
   const response=await page.goto(origin+path);
   assert.equal(response.status(),200,path);
   await page.locator('h1').first().waitFor({state:'attached'});
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator('h1').count(),1,path);
   headings.push(await page.locator('h1').textContent());
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.osmu-studio.com'+path);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   assert.ok(overflow<=1,width+' '+path+' overflow '+overflow);
   if(path.startsWith('/services/')||path.startsWith('/solutions/'))await page.locator('.fn-reading').waitFor();
   if(path==='/contact/'){
    const options=page.locator('#project-brief details.brief-options');
    assert.equal(await options.getAttribute('open'),null);
    for(const name of ['site','contact','memo','consent'])assert.ok(await page.locator('#project-brief [name='+name+']').isVisible(),name);
    await options.locator('summary').click();
    await options.locator('input[name=industry]').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await options.locator('summary').click();
    assert.ok(await page.locator('#project-brief a[href="/privacy/transfer/"]').isVisible());
   }
   if(path==='/')assert.ok(await page.locator('.os-signature h1').evaluate(el=>el.getBoundingClientRect().height<parseFloat(getComputedStyle(el).lineHeight)*2.2));
   console.log(width,path,'PASS');
   if(path.startsWith('/solutions/')){
    const key=path.split('/')[2];
    const href=await page.locator('a[href*="industry='+key+'"][href*="service=3eo"]').first().getAttribute('href');
    assert.equal(new URL(href,origin).origin,origin);
    await page.goto(origin+href);
    await page.waitForFunction(v=>document.querySelector('#project-brief input[name=industry]')?.value===v,industries[key]);
    assert.ok(await page.locator('#project-brief input[name=topic]').first().isChecked());
    console.log(width,key,'prefill PASS');
   }
  }
  assert.notEqual(headings[0],headings[1]);
  await page.fill('#page-audit-input','example.com');
  await page.click('.pa-entry button');
  const gate=page.locator('dialog.pa-gate[open]');
  await gate.locator('[name=company]').fill('QA Studio');
  await gate.locator('[name=email]').fill('test@example.com');
  await gate.locator('[name=industry]').selectOption({index:1});
  await gate.locator('[name=consent]').check();
  await gate.locator('button[name=transfer]').click();
  await gate.getByText('QA retry').waitFor();
  await gate.locator('button[name=transfer]').click();
  await page.locator('.pa-result').waitFor();
  assert.equal(posts,2);
  assert.deepEqual(errors,[]);
  console.log(width,'audit mock 503 retry success PASS');
  await context.close();
 }
}finally{await browser.close()}
