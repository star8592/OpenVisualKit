import fs from 'node:fs';
export const catalog=JSON.parse(fs.readFileSync(new URL('../catalog/registry.json',import.meta.url),'utf8'));
export function search({kind,query='',capability,runtime}={}){
 const q=query.toLowerCase().trim();
 return catalog.components.filter(c=>(!kind||c.kind===kind)&&(!capability||c.capability===capability||c.provides?.includes(capability))&&(!runtime||c.runtime===runtime||c.runtime==='pure-js')&&(!q||JSON.stringify(c).toLowerCase().includes(q)));
}
export function get(id){
 return [...catalog.components,...catalog.styles,...catalog.frameworks].find(c=>c.id===id)??null;
}
export function plan({genre='adventure',style='style.cinematic-coast',runtime='three-webgpu-renderer'}={}){
 const s=catalog.styles.find(x=>x.id===style),f=catalog.frameworks.find(x=>x.genre===genre||x.id===genre);
 if(!s||!f)throw new RangeError('Unknown style or genre; use list_choices');
 if(!['three-webgpu-renderer','gfc-webgl2'].includes(runtime))throw new RangeError('Unsupported runtime');
 const selected=[],missing=[],warnings=[];
 const add=c=>{if(!selected.some(x=>x.id===c.id))selected.push(c);};
 for(const cap of s.requirements){
   if(selected.some(c=>c.capability===cap||c.provides?.includes(cap)))continue;
   const candidates=search({capability:cap,runtime});
   const order=[...(s.preferences[cap]??[]),...(s.preferences.environment??[])];
   const chosen=order.map(id=>candidates.find(c=>c.id===id)).find(Boolean)??candidates.find(c=>c.kind==='bundle')??candidates[0];
   if(chosen)add(chosen);else missing.push({capability:cap,reason:candidates.length?'No style match':'No compatible implementation'});
 }
 if(f.rules)add(get(f.rules));else missing.push({capability:'gameplay',reason:'Design-only framework'});
 for(const cap of f.required){
   if(selected.some(c=>c.capability===cap||c.provides?.includes(cap)))continue;
   const candidates=search({capability:cap,runtime});
   const chosen=candidates.find(c=>c.kind!=='bundle')??candidates[0];
   if(chosen)add(chosen);else missing.push({capability:cap,reason:'No compatible verified component'});
 }
 for(const c of selected)if(c.state!=='production')warnings.push(c.id+': '+c.state);
 return {schemaVersion:1,status:missing.length?'incomplete':warnings.length?'review-required':'ready',runtime,genre:f.genre,style:s,framework:f,selected,missing,warnings,agentAction:'Review choices with user; implement missing capabilities; verify license, runtime, composition, gameplay, screenshot and performance before release.'};
}
