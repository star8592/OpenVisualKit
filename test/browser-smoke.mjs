import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','17873','--strictPort'],{stdio:'ignore'});
const results=[];let browser;
try{
for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:17873/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,300));}
browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--enable-unsafe-webgpu','--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const method of ['preetham','hillaire']){const page=await browser.newPage({viewport:{width:1440,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));try{await page.goto('http://127.0.0.1:17873/?backend=webgl&sky='+method);await page.waitForFunction(()=>window.__ovk!==undefined,{},{timeout:30000});const state=await page.evaluate(()=>window.__ovk);await page.screenshot({path:'evidence/'+method+'.png'});results.push({method,...state,errors});}catch(e){results.push({method,ready:false,error:String(e),errors});}finally{await page.close();}}
}finally{await browser?.close();server.kill();fs.writeFileSync('evidence/browser-smoke.json',JSON.stringify(results,null,2)+'\n');console.log(JSON.stringify(results));}
if(results.length!==2||results.some(x=>!x.ready||x.errors.length))process.exitCode=1;
