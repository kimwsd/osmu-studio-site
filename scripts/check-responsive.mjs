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
  for(const path of ['/','/about/','/services/','/contact/','/work/','/pricing/','/free-audit/','/services/website/','/services/geo/',...Object.keys(industries).map(i=>'/solutions/'+i+'/'),'/tools/audit/']){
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
   if(path==='/'){
    const preview=page.locator('[data-home-preview]');
    const modal=page.locator('#sample-preview dialog[open]');
    assert.equal(await preview.locator('svg').count(),2);
    for(const button of await preview.locator('button').all()){
     await button.click();
     await modal.waitFor();
     if((await button.textContent()).includes('42쪽')){
      await modal.locator('[data-figure] svg').first().waitFor();
      await modal.locator('select').first().selectOption('3');
      await modal.locator('[data-comparison]').waitFor();
     }else{
      await modal.locator('[data-demo] select').first().selectOption('0');
      assert.equal(await modal.locator('[data-demo] strong').nth(1).innerText(),'32');
     }
     assert.ok(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
     await page.keyboard.press('Escape');
     await modal.waitFor({state:'hidden'});
    }
    console.log(width,'home report & dashboard PASS');
   }
   if(path==='/pricing/'||path==='/services/'){
    const box=page.locator('#deliverable-guide');
    const fits=async()=>assert.ok(await box.evaluate(el=>[el,...el.querySelectorAll('dialog, table, [data-report], [data-demo]')].every(x=>!x.clientWidth||x.scrollWidth<=x.clientWidth+1)),path+' sample overflow '+width);
    await box.locator('[data-catalog]>summary').click();
    const groups=box.locator('[data-catalog] details');
    assert.equal(await groups.count(),7);
    for(const g of await groups.all()){await g.locator('summary').click();await fits()}
    if(path==='/services/')await box.locator('[data-plans]>summary').click();
    assert.equal(await box.locator('tbody tr').count(),14);
    await fits();
    const launch=box.locator('[data-samples] > div > button');
    await launch.first().click();
    const modal=box.locator('dialog[open]');
    await modal.waitFor();
    const pick=modal.locator('select').first();
    for(const [i,count] of [15,8,4,5,10].entries()){
     await pick.selectOption(String(i));
     const pager=modal.locator('select').last();
     assert.equal(await pager.locator('option').count(),count);
     let comparisons=0;
     for(let n=0;n<count;n++){
      await pager.selectOption(String(n));
      assert.equal(await modal.locator('[data-report] p').count(),2);
      const chart=modal.locator('[data-figure]');
      await chart.waitFor();
      comparisons+=await chart.locator('[data-comparison]').count();
      assert.ok(await chart.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('svg')].every(svg=>{
       const rect=svg.getBoundingClientRect();
       return rect.width>40&&rect.height>30&&[...svg.querySelectorAll('text')].every(t=>{const b=t.getBoundingClientRect();return b.left>=rect.left-1&&b.right<=rect.right+1});
      })),width+' report '+i+' page '+n);
      await fits();
     }
     assert.ok(comparisons>0);
     await modal.getByRole('button',{name:'이전'}).click();
     await modal.getByRole('button',{name:'다음'}).click();
     assert.ok(await modal.getByRole('button',{name:'다음'}).isDisabled());
    }
    await page.keyboard.press('Escape');
    await launch.last().click();
    const demo=modal.locator('[data-demo]');
    const values=demo.locator('strong');
    assert.deepEqual(await values.allTextContents(),['1,060','49','4.62%']);
    for(const [n,totals] of [[1,[['600','30','5.00%'],['160','10','6.25%'],['300','9','3.00%']]],[0,[['450','18','4.00%'],['100','5','5.00%'],['300','9','3.00%']]]]){
     await demo.locator('select').first().selectOption(String(n));
     for(const [k,v] of totals.entries()){
      await demo.locator('select').last().selectOption(String(k));
      assert.deepEqual(await values.allTextContents(),v);
     }
    }
    await demo.locator('select').last().selectOption('-1');
    assert.deepEqual(await values.allTextContents(),['850','32','3.76%']);
    await demo.locator('select').last().selectOption('1');
    assert.deepEqual(await values.allTextContents(),['100','5','5.00%']);
    await demo.getByText('주별 방문').click();
    assert.equal(await demo.locator('b').first().innerText(),'20회');
    await fits();
    await modal.locator('header button').click();
    await modal.waitFor({state:'hidden'});
    console.log(width,path,'7 groups, 14 comparisons, 42 pages and dashboard PASS');
   }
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
