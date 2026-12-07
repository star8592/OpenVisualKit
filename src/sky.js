import { Vector3 } from 'three/webgpu';
import { SkyMesh } from 'three/addons/objects/SkyMesh.js';
import { Sky as SkyShader } from 'three/addons/objects/Sky.js';
import { Sky } from '@pmndrs/sky';

export const skyCatalog = Object.freeze([
  {id:'preetham', name:'Analytic sky / procedural clouds', source:'https://github.com/mrdoob/three.js', version:'0.187.0', license:'MIT', state:'experimental', backend:'WebGPURenderer'},
  {id:'hillaire', name:'Physical atmosphere / baked IBL', source:'https://github.com/pmndrs/sky', version:'0.6.0', license:'MIT', state:'experimental', backend:'WebGPURenderer'}
]);
export function sunVector(elevation,azimuth) {
  const e=elevation*Math.PI/180, a=azimuth*Math.PI/180;
  return new Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
}
export async function createSky({renderer,scene,id='preetham',elevation=12,azimuth=155,clouds=.35}) {
  if(id==='preetham' && renderer.backend?.isWebGLBackend) {
    const mesh=new SkyShader();mesh.scale.setScalar(450000);
    const u=mesh.material.uniforms;
    u.turbidity.value=2.2;u.rayleigh.value=2.1;u.mieCoefficient.value=.004;u.mieDirectionalG.value=.82;
    u.sunPosition.value.copy(sunVector(elevation,azimuth));scene.add(mesh);
    return {setSun(e,a){u.sunPosition.value.copy(sunVector(e,a));},update(camera){mesh.position.copy(camera.position);},dispose(){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}};
  }
  if(id==='preetham') {
    const mesh=new SkyMesh();
    mesh.scale.setScalar(1000);
    mesh.turbidity.value=2.5; mesh.rayleigh.value=1.8;
    mesh.cloudCoverage.value=clouds; mesh.cloudDensity.value=.55;
    mesh.sunPosition.value.copy(sunVector(elevation,azimuth));
    scene.add(mesh);
    return {setSun(e,a){mesh.sunPosition.value.copy(sunVector(e,a));},update(camera){mesh.position.copy(camera.position);},dispose(){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}};
  }
  if(id==='hillaire') {
    if(renderer.backend?.isWebGLBackend)throw new Error('Hillaire physical atmosphere requires a WebGPU backend');
    const sky=new Sky(renderer,{preset:'earth',enableAerialPerspective:false,exposure:40});
    sky.setSunDirection({elevation,azimuth}); sky.attach(scene,{environment:false});
    try{await sky.compileAsync();}catch(e){sky.detach();sky.dispose();throw e;}
    return {setSun(e,a){sky.setSunDirection({elevation:e,azimuth:a});},update(camera){sky.update(camera);},dispose(){sky.detach();sky.dispose();}};
  }
  throw new RangeError('Unknown sky: '+id);
}
