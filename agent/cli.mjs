#!/usr/bin/env node
import {catalog,search,get,plan} from './catalog.js';
try{
 const [cmd,arg]=process.argv.slice(2);
 const input=arg&&['search','plan'].includes(cmd)?JSON.parse(arg):{};
 const out=cmd==='list'?catalog:cmd==='search'?search(input):cmd==='get'?get(arg):cmd==='plan'?plan(input):null;
 if(out===null)throw new Error('Usage: node agent/cli.mjs list | search JSON | get ID | plan JSON');
 console.log(JSON.stringify(out,null,2));
}catch(e){console.error(e.message);process.exitCode=1;}
