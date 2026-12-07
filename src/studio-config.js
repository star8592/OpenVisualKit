export const PARAMS = Object.freeze({
  atmosphere:{id:'atmosphere',label:'天空与大气',component:'sky.preetham',values:{sunElevation:{label:'太阳高度',type:'number',min:0,max:55,step:1,unit:'°',default:17},warmth:{label:'光线暖度',type:'number',min:0,max:100,step:1,unit:'%',default:58},haze:{label:'空气透视',type:'number',min:0,max:100,step:1,unit:'%',default:34}}},
  water:{id:'water',label:'海洋',component:'environment.wave-water',values:{waterHue:{label:'海水蓝度',type:'number',min:0,max:100,step:1,unit:'%',default:58},waveAmplitude:{label:'波浪幅度',type:'number',min:0,max:100,step:1,unit:'%',default:32}}},
  terrain:{id:'terrain',label:'岛屿地形',component:'environment.island-terrain',values:{terrainHeight:{label:'山体高度',type:'number',min:0,max:100,step:1,unit:'%',default:55},terrainRuggedness:{label:'地形起伏',type:'number',min:0,max:100,step:1,unit:'%',default:48}}},
  vegetation:{id:'vegetation',label:'植被',component:'environment.procedural-forest',values:{vegetationDensity:{label:'植被密度',type:'number',min:0,max:100,step:1,unit:'%',default:54},treeScale:{label:'树木大小',type:'number',min:50,max:160,step:1,unit:'%',default:100}}},
  gameplay:{id:'gameplay',label:'游戏玩法与角色',component:'gameplay.collect-extract',values:{playerSpeed:{label:'角色速度',type:'number',min:2,max:12,step:.5,unit:'m/s',default:6},crystalCount:{label:'水晶数量',type:'number',min:3,max:12,step:1,unit:'颗',default:6},characterScale:{label:'角色比例',type:'number',min:80,max:180,step:1,unit:'%',default:138}}},
  clouds:{id:'clouds',label:'云层',component:'clouds.distant-puffs',values:{cloudDensity:{label:'云层密度',type:'number',min:0,max:100,step:1,unit:'%',default:38}}},
  lighting:{id:'lighting',label:'光照',component:'lighting.island-daylight',values:{lightingIntensity:{label:'整体光照',type:'number',min:50,max:160,step:1,unit:'%',default:100}}},
  materials:{id:'materials',label:'材质',component:'materials.coastal-surfaces',values:{materialRoughness:{label:'表面粗糙度',type:'number',min:10,max:100,step:1,unit:'%',default:78}}},
  feedback:{id:'feedback',label:'视觉反馈',component:'feedback.crystal-collection',values:{crystalGlow:{label:'晶体发光',type:'number',min:0,max:100,step:1,unit:'%',default:52}}},
  camera:{id:'camera',label:'镜头与输入',component:'input.keyboard-camera',values:{cameraFollow:{label:'镜头跟随',type:'number',min:10,max:80,step:1,unit:'%',default:35}}}
});
export const STYLES = Object.freeze({
  cinematic:{id:'style.cinematic-coast',name:'电影级海岸',description:'温暖夕阳、深蓝海水、自然山体与电影感空气透视',palette:{sky:'#e5a66e',fog:'#b6a18a',water:'#267d91',land:'#52775c',rock:'#857c6a',leaf:'#3c765b',light:'#ffe0b6',accent:'#ffd16a'},values:{sunElevation:17,warmth:68,haze:42,waterHue:64,waveAmplitude:32,terrainHeight:58,terrainRuggedness:52,vegetationDensity:50,treeScale:100,playerSpeed:6,crystalCount:6,characterScale:138,cloudDensity:38,lightingIntensity:100,materialRoughness:78,crystalGlow:52,cameraFollow:35}},
  illustrated:{id:'style.soft-illustrated',name:'动画绘本',description:'清亮配色、圆润轮廓、柔和光照与轻快氛围',palette:{sky:'#8fc6d4',fog:'#c3d7ce',water:'#4aabb9',land:'#91ad69',rock:'#b2a083',leaf:'#6d9d67',light:'#fff0c9',accent:'#ffe27d'},values:{sunElevation:30,warmth:45,haze:22,waterHue:75,waveAmplitude:22,terrainHeight:45,terrainRuggedness:24,vegetationDensity:68,treeScale:112,playerSpeed:7,crystalCount:8,characterScale:138,cloudDensity:42,lightingIntensity:95,materialRoughness:66,crystalGlow:58,cameraFollow:40}},
  ink:{id:'style.ink-fantasy',name:'东方水墨幻想',description:'黛青山峦、雾色水面、克制点缀与东方幻想气质',palette:{sky:'#8b9d9a',fog:'#9eaaa2',water:'#536f77',land:'#71877a',rock:'#747b76',leaf:'#718c77',light:'#e8e1c8',accent:'#d9bd86'},values:{sunElevation:22,warmth:34,haze:68,waterHue:34,waveAmplitude:16,terrainHeight:74,terrainRuggedness:70,vegetationDensity:35,treeScale:95,playerSpeed:5,crystalCount:5,characterScale:138,cloudDensity:65,lightingIntensity:85,materialRoughness:90,crystalGlow:35,cameraFollow:30}}
});
export function defaults(){const out={};for(const group of Object.values(PARAMS))for(const [key,p] of Object.entries(group.values))out[key]=p.default;return {...out,...structuredClone(STYLES.cinematic.values)};}
export function styleValues(id){if(!STYLES[id])throw new RangeError('Unknown style: '+id);return {...defaults(),...structuredClone(STYLES[id].values)};}
export function clampConfig(values){const out={};for(const [group,spec] of Object.entries(PARAMS)){out[group]={};for(const [key,p] of Object.entries(spec.values)){const v=Number(values[key]??p.default);out[group][key]=Math.min(p.max,Math.max(p.min,Number.isFinite(v)?v:p.default));}}return out;}
export function flattenConfig(groups){return Object.fromEntries(Object.values(groups).flatMap(g=>Object.entries(g)));}
const PATHS=Object.freeze({sunElevation:'/atmosphere/sunElevation',warmth:'/atmosphere/warmth',haze:'/atmosphere/haze',waterHue:'/water/waterHue',waveAmplitude:'/water/waveAmplitude',terrainHeight:'/terrain/terrainHeight',terrainRuggedness:'/terrain/terrainRuggedness',vegetationDensity:'/vegetation/vegetationDensity',treeScale:'/vegetation/treeScale',playerSpeed:'/gameplay/playerSpeed',crystalCount:'/gameplay/crystalCount',characterScale:'/gameplay/characterScale',cloudDensity:'/clouds/cloudDensity',lightingIntensity:'/lighting/lightingIntensity',materialRoughness:'/materials/materialRoughness',crystalGlow:'/feedback/crystalGlow',cameraFollow:'/camera/cameraFollow'});
export function parseAdjustment(text,current){
 const s=String(text||'').trim().toLowerCase(),values={},notes=[];
 const rules=[
  {re:/(太阳|阳光|sun).*(低|lower)|((低|更低|落日|sunset).*(太阳|阳光|sun))/,key:'sunElevation',delta:-7,n:'降低太阳高度'},
  {re:/(太阳|阳光|sun).*(高|升|higher)|((高|更高).*(太阳|阳光))/,key:'sunElevation',delta:7,n:'提高太阳高度'},
  {re:/(暖|warm|golden)/,key:'warmth',delta:16,n:'增加暖色光'},
  {re:/(冷|清冷|cool)/,key:'warmth',delta:-16,n:'降低光线暖度'},
  {re:/(雾|朦胧|空气透视|haze)/,key:'haze',delta:18,n:'增加空气透视'},
  {re:/(清晰|通透|clear)/,key:'haze',delta:-18,n:'减少空气透视'},
  {re:/(海|海水|water).*(蓝|blue)|更蓝/,key:'waterHue',delta:18,n:'增强海水蓝度'},
  {re:/(海|海水|water).*(浅|浅色)|更浅/,key:'waterHue',delta:-15,n:'减淡海水颜色'},
  {re:/(浪|波浪|wave).*(大|强|汹涌)|更大.*浪/,key:'waveAmplitude',delta:20,n:'增强波浪幅度'},
  {re:/(浪|波浪|wave).*(小|平静|弱)|更平静/,key:'waveAmplitude',delta:-18,n:'减弱波浪幅度'},
  {re:/(山|地形|mountain).*(高|更高|陡)/,key:'terrainHeight',delta:18,n:'提高山体'},
  {re:/(山|地形|mountain).*(低|平缓|矮)/,key:'terrainHeight',delta:-18,n:'降低山体'},
  {re:/(树|植被|森林|forest).*(多|密|茂盛)/,key:'vegetationDensity',delta:20,n:'增加植被密度'},
  {re:/(树|植被|森林|forest).*(少|稀疏)/,key:'vegetationDensity',delta:-20,n:'降低植被密度'},
  {re:/(树).*(大|高)/,key:'treeScale',delta:12,n:'放大树木'},
  {re:/(树).*(小|矮)/,key:'treeScale',delta:-12,n:'缩小树木'},
  {re:/(跑|移动|角色|player).*(快|迅速)/,key:'playerSpeed',delta:1.5,n:'提高角色速度'},
  {re:/(跑|移动|角色|player).*(慢)/,key:'playerSpeed',delta:-1.5,n:'降低角色速度'},
  {re:/(水晶|宝石|collectible).*(多|增加)/,key:'crystalCount',delta:2,n:'增加收集目标'},
  {re:/(水晶|宝石|collectible).*(少|减少)/,key:'crystalCount',delta:-2,n:'减少收集目标'},
  {re:/(云|cloud).*(多|密|厚)/,key:'cloudDensity',delta:18,n:'增加云层密度'},
  {re:/(云|cloud).*(少|薄|稀)/,key:'cloudDensity',delta:-18,n:'减少云层密度'},
  {re:/(光照|灯光|亮度|lighting).*(强|亮|高)/,key:'lightingIntensity',delta:15,n:'增强整体光照'},
  {re:/(光照|灯光|亮度|lighting).*(弱|暗|低)/,key:'lightingIntensity',delta:-15,n:'降低整体光照'},
  {re:/(材质|表面).*(粗糙|哑光)/,key:'materialRoughness',delta:15,n:'增加材质粗糙度'},
  {re:/(材质|表面).*(光滑|光泽)/,key:'materialRoughness',delta:-15,n:'降低材质粗糙度'},
  {re:/(晶体|水晶|宝石).*(更亮|发光|闪亮)/,key:'crystalGlow',delta:20,n:'增强晶体发光'},
  {re:/(晶体|水晶|宝石).*(暗|不亮)/,key:'crystalGlow',delta:-20,n:'降低晶体发光'},
  {re:/(镜头|摄像机|camera).*(跟随快|灵敏)/,key:'cameraFollow',delta:12,n:'加快镜头跟随'},
  {re:/(镜头|摄像机|camera).*(跟随慢|平滑)/,key:'cameraFollow',delta:-12,n:'放慢镜头跟随'},
  {re:/(角色|人物).*(大一点|更大|高一点)/,key:'characterScale',delta:12,n:'放大角色'},
  {re:/(角色|人物).*(小一点|更小|矮一点)/,key:'characterScale',delta:-12,n:'缩小角色'}
 ];
 const schema=Object.values(PARAMS).flatMap(g=>Object.entries(g.values));
 if(/恢复默认|重置|reset/.test(s)){Object.assign(values,defaults());notes.push('恢复默认配置');}
 else for(const r of rules){if(r.re.test(s)){const spec=schema.find(([k])=>k===r.key)?.[1];values[r.key]=Math.min(spec.max,Math.max(spec.min,(current[r.key]??spec.default)+r.delta));notes.push(r.n);}}
 const patch=Object.entries(values).map(([key,value])=>({op:'replace',path:PATHS[key],value}));
 return {patch,values,notes,unmatched:notes.length===0};
}
