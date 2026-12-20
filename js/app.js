
const WHATSAPP = "524444163561";
const wa = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-");
const menu=document.getElementById("menu"), main=document.getElementById("catalogo");
SECCIONES.forEach(sec=>{
 const ms=MAQUINAS.filter(m=>m.seccion===sec); if(!ms.length) return;
 const a=document.createElement("a"); a.href="#"+slug(sec); a.textContent=sec; menu.appendChild(a);
 const s=document.createElement("section"); s.id=slug(sec);
 s.innerHTML=`<h2>${sec}</h2><div class="grid"></div>`;
 const grid=s.querySelector(".grid");
 ms.forEach(m=>{
  const b=document.createElement("button"); b.className="tarjeta";
  b.innerHTML=`${m.modelo3d?'<span class="badge3d">3D</span>':''}${m.foto?`<img loading="lazy" src="${m.foto}" alt="${m.nombre}">`:`<div class="sin-foto">Foto próximamente</div>`}<h3>${m.nombre}</h3>`;
  b.onclick=()=>abrir(m); grid.appendChild(b);
 });
 main.appendChild(s);
});
const modal=document.getElementById("modal"); let actual=null, visorCargado=false;
function abrir(m){ actual=m;
 document.getElementById("m-foto").style.display=m.foto?"block":"none";
 if(m.foto) document.getElementById("m-foto").src=m.foto;
 document.getElementById("visor").style.display="none";
 document.getElementById("m-nombre").textContent=m.nombre;
 document.getElementById("m-musculos").textContent=m.musculos||"Pregúntanos por esta máquina.";
 document.getElementById("m-carac").innerHTML=(m.caracteristicas&&m.caracteristicas.length?m.caracteristicas:["Pregúntanos por esta máquina."]).map(c=>`<li>${c}</li>`).join("");
 const b3=document.getElementById("m-3d"); b3.style.display=m.modelo3d?"block":"none";
 document.getElementById("m-wa").href=wa(`Hola Gym Market, vi la ${m.nombre} en su catálogo y quiero cotizar.`);
 modal.classList.add("abierto"); document.body.style.overflow="hidden";
 history.pushState({modal:true},"","#"+m.id);
}
function cerrar(){ modal.classList.remove("abierto"); document.body.style.overflow=""; }
document.getElementById("m-cerrar").onclick=()=>history.back();
window.addEventListener("popstate",cerrar);
// Visor 3D: solo se carga al tocar Ver en 3D
document.getElementById("m-3d").onclick=async()=>{
 const v=document.getElementById("visor");
 document.getElementById("m-foto").style.display="none"; v.style.display="block";
 if(!visorCargado){ visorCargado=true;
  await cargarScript("https://unpkg.com/three@0.147.0/build/three.min.js");
  await cargarScript("https://unpkg.com/three@0.147.0/examples/js/loaders/GLTFLoader.js").catch(()=>{});
 }
 iniciarVisor(v,"modelos/"+actual.modelo3d);
};
function cargarScript(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
function iniciarVisor(el,url){
 el.innerHTML="";
 const scene=new THREE.Scene(); scene.background=new THREE.Color(0xf7f9fb);
 const cam=new THREE.PerspectiveCamera(45,el.clientWidth/el.clientHeight,.1,100); cam.position.set(2.4,1.6,3.2);
 const ren=new THREE.WebGLRenderer({antialias:true}); ren.setSize(el.clientWidth,el.clientHeight); el.appendChild(ren.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0xcccccc,1.1));
 const d=new THREE.DirectionalLight(0xffffff,1.4); d.position.set(3,5,4); scene.add(d);
 let modelo=null,auto=true,rx=.25,ry=.6,dist=4.2;
 new THREE.GLTFLoader().load(url,g=>{modelo=g.scene;scene.add(modelo);});
 let drag=false,px=0,py=0,pinch=0;
 el.onpointerdown=e=>{drag=true;px=e.clientX;py=e.clientY;auto=false;};
 el.onpointerup=()=>drag=false;
 el.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-px)*.01;rx+=(e.clientY-py)*.01;rx=Math.max(-.2,Math.min(1.2,rx));px=e.clientX;py=e.clientY;};
 el.onwheel=e=>{e.preventDefault();dist=Math.max(1.6,Math.min(8,dist+e.deltaY*.01));};
 el.ontouchmove=e=>{if(e.touches.length===2){const t=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pinch)dist=Math.max(1.6,Math.min(8,dist-(t-pinch)*.01));pinch=t;}};
 (function anim(){requestAnimationFrame(anim);if(auto)ry+=.008;
  cam.position.set(Math.sin(ry)*Math.cos(rx)*dist,Math.sin(rx)*dist+0.6,Math.cos(ry)*Math.cos(rx)*dist);cam.lookAt(0,.6,0);
  ren.render(scene,cam);})();
 const b=document.createElement("button");b.textContent="Giro automático";b.className="btn btn-azul";b.style.margin="10px";
 b.onclick=()=>auto=!auto; el.appendChild(b);
}
