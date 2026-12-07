// Original deterministic rules core, renderer-independent. No game assets.
export function start({target=3,positions=[[1,0],[1,1],[2,1]],exit=[2,2]}={}){
  if(!Number.isSafeInteger(target)||target<1||target>positions.length)throw new RangeError('target must be achievable');
  return {x:0,y:0,positions:positions.map(p=>[...p]),exit:[...exit],target,collected:0,phase:'playing',steps:0};
}
export function step(state,action){
  if(state.phase!=='playing')return state;
  const moves={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]};
  if(!Object.hasOwn(moves,action))throw new RangeError('unknown action');
  const [dx,dy]=moves[action],x=state.x+dx,y=state.y+dy;
  const found=state.positions.some(p=>p[0]===x&&p[1]===y);
  const collected=state.collected+Number(found);
  return {...state,x,y,steps:state.steps+1,collected,positions:state.positions.filter(p=>p[0]!==x||p[1]!==y),phase:collected>=state.target&&x===state.exit[0]&&y===state.exit[1]?'won':'playing'};
}
