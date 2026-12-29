// Visor 3D de las fichas. Recibe un archivo .glb y lo muestra centrado, girando despacio.
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/addons/libs/meshopt_decoder.module.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";

function sombra(){
 const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d"),g=x.createRadialGradient(128,128,10,128,128,126);
 g.addColorStop(0,"rgba(17,19,24,.38)");g.addColorStop(.6,"rgba(17,19,24,.13)");g.addColorStop(1,"rgba(17,19,24,0)");x.fillStyle=g;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c);
}
export async function montar(caja,archivo,avance,vigente){
 const cargador=new GLTFLoader();cargador.setMeshoptDecoder(MeshoptDecoder);
 const gltf=await cargador.loadAsync(archivo,e=>{if(e.lengthComputable)avance(Math.round(e.loaded/e.total*100));});
 const soltarModelo=()=>gltf.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();[].concat(o.material||[]).forEach(m=>{Object.values(m).forEach(t=>t&&t.isTexture&&t.dispose());m.dispose();});});
 if(!vigente()){soltarModelo();return null;}
 const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
 const escena=new THREE.Scene(),pm=new THREE.PMREMGenerator(ren),amb=pm.fromScene(new RoomEnvironment(ren),.04);escena.environment=amb.texture;
 const luz=new THREE.DirectionalLight(0xffffff,1.4);luz.position.set(3,6,4);escena.add(luz);
 // tamaño y centro iguales para todos los modelos, sin importar cómo vengan
 const grupo=new THREE.Group();grupo.add(gltf.scene);let caja3=new THREE.Box3().setFromObject(gltf.scene);const tam=caja3.getSize(new THREE.Vector3());gltf.scene.scale.multiplyScalar(2/(Math.max(tam.x,tam.y,tam.z)||1));
 caja3=new THREE.Box3().setFromObject(gltf.scene);const cen=caja3.getCenter(new THREE.Vector3()),t2=caja3.getSize(new THREE.Vector3());gltf.scene.position.sub(cen);escena.add(grupo);
 const piso=new THREE.Mesh(new THREE.PlaneGeometry(t2.x*1.7+.3,t2.z*1.7+.3),new THREE.MeshBasicMaterial({map:sombra(),transparent:true,depthWrite:false}));piso.rotation.x=-Math.PI/2;piso.position.y=-t2.y/2-.004;escena.add(piso);
 const cam=new THREE.PerspectiveCamera(32,1,.05,50),radio=t2.length()/2,dir=new THREE.Vector3(.75,.38,1).normalize();
 const ctl=new OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.enablePan=false;ctl.maxPolarAngle=Math.PI*.53;ctl.autoRotate=!matchMedia("(prefers-reduced-motion: reduce)").matches;ctl.autoRotateSpeed=1.4;ctl.addEventListener("start",()=>{ctl.autoRotate=false;});
 let lejos=0;
 function medir(){const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return;ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();const v=THREE.MathUtils.degToRad(cam.fov)/2,a=Math.atan(Math.tan(v)*cam.aspect),d=radio/Math.sin(Math.min(v,a))*.92;
  if(!lejos)cam.position.copy(dir).multiplyScalar(d);else cam.position.multiplyScalar(d/lejos);lejos=d;ctl.minDistance=d*.4;ctl.maxDistance=d*1.4;}
 caja.innerHTML="";caja.appendChild(ren.domElement);ren.domElement.setAttribute("aria-label","Modelo 3D. Arrastra para girar");medir();
 const ro=new ResizeObserver(medir);ro.observe(caja);
 ren.setAnimationLoop(()=>{ctl.update();ren.render(escena,cam);});
 return()=>{ren.setAnimationLoop(null);ro.disconnect();ctl.dispose();soltarModelo();piso.geometry.dispose();piso.material.map.dispose();piso.material.dispose();amb.dispose();pm.dispose();ren.dispose();ren.forceContextLoss();ren.domElement.remove();};
}
