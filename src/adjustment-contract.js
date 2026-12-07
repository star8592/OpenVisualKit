import {PARAMS,parseAdjustment} from './studio-config.js';
const groups=Object.entries(PARAMS);
export const COMPONENT_INTERFACES=Object.freeze(groups.map(([group,spec])=>Object.freeze({
 componentId:spec.component,version:'0.1.0',group,
 parameters:Object.freeze(Object.entries(spec.values).map(([id,p])=>Object.freeze({id,label:p.label,type:p.type,minimum:p.min,maximum:p.max,step:p.step,unit:p.unit,default:p.default,adjustableBy:'natural-language+json-patch'}))),
 patchFormat:'RFC6902',lifecycle:['create','apply','update','dispose']
})));
export function interpretAdjustment(intent,currentValues={}){
 const r=parseAdjustment(intent,currentValues);
 return {format:'application/json-patch+json',standard:'RFC6902',patch:r.patch,changes:r.values,explanation:r.notes,unmatched:r.unmatched,requiresPreview:true,autoApply:false};
}
const ALIASES=Object.freeze({'character.explorer':'gameplay'});
export function interfaceFor(componentId){return COMPONENT_INTERFACES.find(x=>x.componentId===componentId||x.group===componentId||x.group===ALIASES[componentId])??null;}
