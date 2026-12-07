import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
fs.mkdirSync('evidence/demo/video',{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','17874','--strictPort'],{stdio:'ignore'});
let browser,errors=[];const results=[];
try{
 for(let i=0;i<40;i++){try{if((await fetch('http://127.0.0.1:17874/studio.html?backend=webgl')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const context=await browser.newContext({viewport:{width:1600,height:900},recordVideo:{dir:'evidence/demo/video',size:{width:1600,height:900}}});
 const page=await context.newPage();errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:17874/studio.html?backend=webgl');await page.waitForFunction(()=>window.__OVK_STUDIO__?.game?.backend,{timeout:45000});
 await page.waitForTimeout(1400);await page.screenshot({path:'evidence/demo/01-initial.png'});
 assert.equal(await page.evaluate(()=>window.__OVK_STUDIO__.game.backend),'WebGL2');
 await page.locator('[data-style="illustrated"]').click();await page.waitForTimeout(1400);await page.screenshot({path:'evidence/demo/02-style-selected.png'});
 await page.locator('#prompt').fill('海水更蓝，波浪更大，山体更高，树木更加茂盛');await page.locator('#apply').click();await page.waitForTimeout(1400);await page.screenshot({path:'evidence/demo/03-language-adjusted.png'});
 const values=await page.evaluate(()=>window.__OVK_STUDIO__.values);
 assert.equal(values.waterHue,93);assert.equal(values.waveAmplitude,42);assert.equal(values.terrainHeight,63);assert.equal(values.vegetationDensity,88);
 const before=await page.evaluate(()=>window.__OVK_STUDIO__.game.player.position.z);
 await page.keyboard.down('KeyW');await page.waitForTimeout(1100);await page.keyboard.up('KeyW');
 const after=await page.evaluate(()=>window.__OVK_STUDIO__.game.player.position.z);
 assert.ok(after<before,'player should move north: before='+before+', after='+after);
 await page.evaluate(()=>{const g=window.__OVK_STUDIO__.game;const c=g.crystals.find(x=>!x.collected);g.player.position.copy(c.group.position);});await page.keyboard.down('Space');await page.waitForTimeout(180);await page.keyboard.up('Space');await page.waitForTimeout(250);const collected=await page.evaluate(()=>window.__OVK_STUDIO__.game.rulesState.collected);assert.equal(collected,1,'the shared collect/extract rules core should receive the player collection action');
 await page.waitForTimeout(900);const video=page.video();await context.close();const videoPath=await video.path();fs.copyFileSync(videoPath,'evidence/demo/video/choose-tune-play.webm');if(videoPath!=='evidence/demo/video/choose-tune-play.webm')fs.unlinkSync(videoPath);
 results.push({ready:true,backend:'WebGL2 software smoke-test',values,playerMoved:{before,after},collected,errors,video:'evidence/demo/video/choose-tune-play.webm'});
}catch(e){results.push({ready:false,error:String(e),errors});}finally{await browser?.close();server.kill();fs.writeFileSync('evidence/demo/studio-smoke.json',JSON.stringify(results,null,2)+'\n');console.log(JSON.stringify(results));}
if(results.length!==1||!results[0].ready||results[0].errors.length)process.exitCode=1;
