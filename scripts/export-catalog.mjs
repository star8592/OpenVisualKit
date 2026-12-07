import fs from 'node:fs';
import path from 'node:path';
import {COMPONENT_INTERFACES} from '../src/adjustment-contract.js';
const interfaces={schemaVersion:1,standard:'JSON Schema + RFC 6902 JSON Patch',interfaces:COMPONENT_INTERFACES};
function copy(src,dst){if(!fs.existsSync(src))return;fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(src,dst);}
fs.mkdirSync('catalog',{recursive:true});
fs.writeFileSync('catalog/adjustment-interfaces.json',JSON.stringify(interfaces,null,2)+'\n');
copy('catalog/registry.json','public/catalog/registry.json');
copy('catalog/adjustment-interfaces.json','public/catalog/adjustment-interfaces.json');
copy('demos/island-atelier/manifest.json','public/demo/manifest.json');
copy('evidence/demo/openvisualkit-demo.mp4','public/demo/openvisualkit-demo.mp4');
copy('evidence/demo/03-language-adjusted.png','public/demo/poster.png');
copy('docs/AI-SUPPLY.md','public/docs/AI-SUPPLY.md');
copy('docs/PRINCIPLES.md','public/docs/PRINCIPLES.md');
copy('THIRD_PARTY_NOTICES.md','public/THIRD_PARTY_NOTICES.md');
console.log('Exported '+COMPONENT_INTERFACES.length+' component interfaces and synchronized public catalog/demo assets.');
