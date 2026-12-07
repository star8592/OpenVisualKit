import * as T from 'three/webgpu';
import { createSky,sunVector } from './sky.js';
const q=new URLSearchParams(location.search),host=document.querySelector('#view'),status=document.querySelector('#status'),method=document.querySelector('#method'),elev=document.querySelector('#elev'),angle=document.querySelector('#angle');
if(q.get('sky')==='hillaire')method.value='hillaire';
if(q.has('elev'))elev.value=q.get('elev');
angle.value=elev.value+'°';
try{
const renderer=new T.WebGPURenderer({antialias:true,forceWebGL:q.get('backend')==='webgl'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1;host.prepend(renderer.domElement);await renderer.init();
const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.1,2000);camera.position.set(0,7,22);camera.lookAt(0,6,-40);
const resize=()=>{renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();};resize();new ResizeObserver(resize).observe(host);
const ground=new T.Mesh(new T.PlaneGeometry(1200,1200),new T.MeshStandardMaterial({color:0x354d50,roughness:.87}));ground.rotation.x=-Math.PI/2;ground.position.y=-.4;scene.add(ground);
const sun=new T.DirectionalLight(0xffe0be,2);scene.add(sun,new T.HemisphereLight(0xddeeff,0x465557,1.5));
const sphere=new T.Mesh(new T.SphereGeometry(2,48,32),new T.MeshStandardMaterial({color:0xd5b88c,roughness:.35}));sphere.position.set(-5,2,-10);scene.add(sphere);
const box=new T.Mesh(new T.BoxGeometry(3,5,3),new T.MeshStandardMaterial({color:0x839f9d,roughness:.8}));box.position.set(4,2.5,-13);scene.add(box);
const sky=await createSky({renderer,scene,id:method.value,elevation:Number(elev.value),azimuth:155});
const setSun=()=>{let e=Number(elev.value);angle.value=e+'°';sun.position.copy(sunVector(e,155).multiplyScalar(100));sky.setSun(e,155);};setSun();elev.addEventListener('input',setSun);
method.addEventListener('change',()=>{q.set('sky',method.value);q.set('elev',elev.value);location.search=q;});
let frames=0;const backend=renderer.backend.isWebGPUBackend?'WebGPU':renderer.backend.isWebGLBackend?'WebGL2':'unknown';
renderer.setAnimationLoop(()=>{sky.update(camera);renderer.render(scene,camera);frames++;if(frames===3){status.textContent=backend+' · '+method.value+' · interactive';window.__ovk={ready:true,backend,method:method.value};}});
window.addEventListener('pagehide',()=>{renderer.setAnimationLoop(null);sky.dispose();renderer.dispose();},{once:true});
}catch(e){status.textContent='Renderer failed: '+e.message;window.__ovk={ready:false,error:String(e)};console.error(e);}
