// Original deterministic collect/extract rules core, renderer-independent.
export function start({target=3}={}){
 if(!Number.isSafeInteger(target)||target<1||target>99)throw new RangeError('target must be an integer from 1 to 99');
 return Object.freeze({target,collected:0,phase:'playing',steps:0});
}
export function step(state,action){
 if(state.phase==='won')return state;
 if(action==='collect'){
  if(state.phase!=='playing')return state;
  const collected=Math.min(state.target,state.collected+1);
  return Object.freeze({...state,collected,phase:collected>=state.target?'ready-to-extract':'playing',steps:state.steps+1});
 }
 if(action==='extract'){
  if(state.phase!=='ready-to-extract')return state;
  return Object.freeze({...state,phase:'won',steps:state.steps+1});
 }
 throw new RangeError('unknown action: '+action);
}
