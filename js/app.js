const WHATSAPP="524444163561";
const wa=m=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function cargarFoto(img,path){img.onerror=()=>{img.onerror=null;img.alt="Foto próximamente";};img.src=path;}
document.querySelectorAll("img[data-foto]").forEach(i=>cargarFoto(i,i.dataset.foto));
// Líneas de gimnasio: una máquina sin "linea" es de Blue Edition; "ambas" sale en las dos
const lineaDe=m=>m.linea||"azul",esDe=(m,l)=>lineaDe(m)==="ambas"||lineaDe(m)===l;
let lineaActual=null;
// Un gimnasio sin fotos se muestra después; cuando tenga fotos vuelve a su lugar solo
const conFotos=l=>!!l.foto||MAQUINAS.some(m=>m.foto&&lineaDe(m)===l.id),LINEAS_ORDEN=[...LINEAS].sort((a,b)=>conFotos(b)-conFotos(a));
document.getElementById("cotiza-lineas").innerHTML=LINEAS_ORDEN.map(l=>`<label class="opcion"><input type="radio" name="paquete" value="${l.nombre}"><span>${l.nombre}<small>${l.colores}</small></span></label>`).join("");
document.getElementById("lineas-grid").innerHTML=LINEAS_ORDEN.map((l,i)=>`<a class="linea linea-${l.id}${i?"":" linea-principal"}${conFotos(l)?"":" linea-pendiente"}" href="#/linea-${l.id}"><div class="linea-img ${l.tipoFoto==="maquina"?"es-maquina":""}">${l.foto?`<img src="${l.foto}" alt="${l.nombre}" loading="lazy">`:""}</div>${conFotos(l)?"":`<span class="linea-aviso">Próximamente</span>`}<div class="linea-info"><p>${l.colores}</p><h3>${l.nombre}</h3><span>${conFotos(l)?"Ver el equipo":"Pedir información"}</span></div></a>`).join("");
document.getElementById("paquete-grid").innerHTML=PAQUETE.map(p=>`<article><h3>${p.titulo}</h3><p>${p.texto}</p></article>`).join("");
const menu=document.getElementById("menu"),main=document.getElementById("catalogo");
SECCIONES.forEach(sec=>{
 const ms=MAQUINAS.filter(m=>m.seccion===sec&&m.foto);if(!ms.length)return;
 const a=document.createElement("a");a.href="#"+slug(sec);a.textContent=sec;a.dataset.sec=slug(sec);menu.appendChild(a);
 const s=document.createElement("section");s.id=slug(sec);
 s.innerHTML=`<h2>${sec} <span class="conteo">${ms.length}</span></h2><div class="grid"></div>`;const grid=s.querySelector(".grid");
 ms.forEach((m,idx)=>{
  const b=document.createElement("button");b.className="tarjeta";
  b.innerHTML=`${m.modelo3d?`<span class="badge3d">3D</span>`:""}${m.foto?`<div class="foto-wrap"><img ${(sec!==SECCIONES[0]||idx>=4)?'loading="lazy"':""} alt="${m.nombre}${m.marca?" "+m.marca:""}"></div>`:`<div class="sin-foto">Foto próximamente</div>`}<h3>${m.nombre}</h3><p class="marca">${m.marca||""}</p>`;
  if(m.foto)cargarFoto(b.querySelector("img"),m.foto);
  b.dataset.buscar=(m.nombre+' '+(m.marca||'')+' '+(m.buscar||'')).toLowerCase();b.dataset.lineas=LINEAS.filter(l=>esDe(m,l.id)).map(l=>l.id).join(" ");b.onclick=()=>abrir(m,true);grid.appendChild(b);
 });
 main.appendChild(s);
});
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(scrollY<main.offsetTop-innerHeight*0.45){menu.querySelectorAll("a").forEach(a=>a.classList.remove("activo"));return;}if(e.isIntersecting&&!document.getElementById("buscador").value.trim()){
 menu.querySelectorAll("a").forEach(a=>a.classList.toggle("activo",a.dataset.sec===e.target.id));
 const act=menu.querySelector("a.activo");const st=document.getElementById("secciones-texto");if(st)st.textContent=act?act.textContent:"Secciones";
}})},{rootMargin:"-35% 0px -55% 0px"});
document.querySelectorAll("main section").forEach(s=>obs.observe(s));
addEventListener("scroll",()=>{if(scrollY<main.offsetTop-innerHeight*0.45){menu.querySelectorAll("a").forEach(a=>a.classList.remove("activo"));const st=document.getElementById("secciones-texto");if(st)st.textContent="Secciones";}},{passive:true});
// Secciones desplegable limpio
(function(){
 const btn=document.getElementById("btn-secciones");if(!btn)return;
 const cerrar=()=>{menu.classList.remove("abierto");menu.setAttribute("aria-hidden","true");btn.classList.remove("abierto");btn.setAttribute("aria-expanded","false");};
 btn.addEventListener("click",e=>{e.stopPropagation();const abrir=!menu.classList.contains("abierto");menu.classList.toggle("abierto",abrir);menu.setAttribute("aria-hidden",String(!abrir));btn.classList.toggle("abierto",abrir);btn.setAttribute("aria-expanded",String(abrir));});
 menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",cerrar));
 document.addEventListener("click",e=>{if(menu.classList.contains("abierto")&&!menu.contains(e.target))cerrar();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrar();});
})();
const modal=document.getElementById("modal");let actual=null;
function abrir(m,push){
 if(window.resetZoom)resetZoom();
 actual=m;const foto=document.getElementById("m-foto");
 foto.style.display=m.foto?"block":"none";if(m.foto)cargarFoto(foto,m.foto);
 document.getElementById("m-nombre").textContent=m.nombre;
 document.getElementById("m-marca").textContent=m.marca||"";
 const esAcc=m.tipo==="accesorio";
 document.getElementById("m-l1-titulo").textContent=esAcc?"Para qué sirve":"Ejercicio";
 document.getElementById("m-l1").textContent=esAcc?(m.uso||""):(m.ejercicio||"");
 document.getElementById("m-l2-titulo").textContent=esAcc?"Se usa con":"Músculos que trabaja";
 document.getElementById("m-l2").textContent=esAcc?(m.seUsaCon||""):(m.musculos||"");
 const car=document.getElementById("m-carac");
 if(m.caracteristicas&&m.caracteristicas.length)
  car.innerHTML="<ul>"+m.caracteristicas.map(c=>`<li>${c}</li>`).join("")+"</ul>";
 else car.innerHTML="";
 document.getElementById("visor").style.display="none";document.getElementById("m-3d").style.display=m.modelo3d?"":"none";
 const mwa=document.getElementById("m-wa");mwa.textContent=esAcc?"Cotizar por WhatsApp":"Cotizar esta máquina por WhatsApp";mwa.href=wa(`Hola Gym Market, me interesa: ${m.nombre}${m.marca?" "+m.marca:""}${lineaActual?" ("+LINEAS.find(l=>l.id===lineaActual).nombre+")":""}. ¿Me pueden dar información y precio?`);
 modal.classList.add("abierto");document.body.style.overflow="hidden";modal.scrollTop=0;
 if(push)history.pushState({modal:true},"","#"+m.id);
}
function cerrar(){modal.classList.remove("abierto");document.body.style.overflow="";if(window.resetZoom)resetZoom();}
function cerrarModal(){if(history.state&&history.state.modal)history.back();else{cerrar();history.replaceState(null,"","#/linea-"+(lineaActual||LINEAS[0].id));}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("abierto"))cerrarModal();});
modal.addEventListener("click",e=>{if(e.target===modal)cerrarModal();});
document.getElementById("m-cerrar").onclick=cerrarModal;

// Zoom foto modal: pellizcar/doble toque, rueda/clic, arrastrar
(function(){
 const media=document.getElementById("m-media"),img=document.getElementById("m-foto");
 if(!media||!img)return;
 let esc=1,tx=0,ty=0;const pts=new Map();let ini=null,movido=false;
 const aplicar=()=>{img.style.transform=`translate(${tx}px,${ty}px) scale(${esc})`;media.classList.toggle("zoom",esc>1);};
 window.resetZoom=()=>{esc=1;tx=0;ty=0;pts.clear();ini=null;aplicar();};
 const zbtn=document.getElementById("m-zoom");
 if(zbtn){zbtn.addEventListener("pointerdown",e=>e.stopPropagation());
  zbtn.addEventListener("click",e=>{e.stopPropagation();esc=esc>1?1:2.5;limitar();aplicar();});}
 const limitar=()=>{esc=Math.min(4,Math.max(1,esc));if(esc===1){tx=0;ty=0;}
  const mx=media.clientWidth*(esc-1)/2+40,my=media.clientHeight*(esc-1)/2+40;
  tx=Math.min(mx,Math.max(-mx,tx));ty=Math.min(my,Math.max(-my,ty));};
 const centro=e=>{const r=media.getBoundingClientRect();return{x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2};};
 media.addEventListener("wheel",e=>{e.preventDefault();const c=centro(e),antes=esc;
  esc*=e.deltaY<0?1.15:1/1.15;limitar();
  tx=c.x-(c.x-tx)*(esc/antes);ty=c.y-(c.y-ty)*(esc/antes);limitar();aplicar();},{passive:false});
 media.addEventListener("pointerdown",e=>{media.setPointerCapture(e.pointerId);
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});movido=false;
  ini={esc,tx,ty,pts:[...pts.values()]};});
 media.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId)||!ini)return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const ahora=[...pts.values()];
  if(ahora.length===2&&ini.pts.length===2){
   const d0=Math.hypot(ini.pts[0].x-ini.pts[1].x,ini.pts[0].y-ini.pts[1].y);
   const d1=Math.hypot(ahora[0].x-ahora[1].x,ahora[0].y-ahora[1].y);
   esc=ini.esc*(d1/d0);movido=true;
  }else if(ahora.length===1&&ini.pts.length===1&&esc>1){
   tx=ini.tx+(ahora[0].x-ini.pts[0].x);ty=ini.ty+(ahora[0].y-ini.pts[0].y);
   if(Math.hypot(ahora[0].x-ini.pts[0].x,ahora[0].y-ini.pts[0].y)>6)movido=true;
  }
  limitar();aplicar();});
 const soltar=e=>{const eraToque=pts.size===1&&!movido;pts.delete(e.pointerId);
  ini=pts.size?{esc,tx,ty,pts:[...pts.values()]}:null;
  if(eraToque&&e.pointerType!=="mouse"){/* doble toque abajo */}
  if(eraToque&&e.pointerType==="mouse"){esc=esc>1?1:2.5;limitar();aplicar();}};
 media.addEventListener("pointerup",soltar);media.addEventListener("pointercancel",soltar);
 let ultimoToque=0;
 media.addEventListener("touchend",e=>{if(e.touches.length)return;const ahora=Date.now();
  if(ahora-ultimoToque<320&&!movido){esc=esc>1?1:2.5;limitar();aplicar();ultimoToque=0;}
  else ultimoToque=ahora;},{passive:true});
 media.addEventListener("dblclick",e=>e.preventDefault());
})();

const buscador=document.getElementById("buscador"),sinAcento=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function filtrar(){
 const q=sinAcento(buscador.value.trim());let visibles=0,total=0;
 document.querySelectorAll("main section").forEach(s=>{
  let n=0,enLinea=0;
  s.querySelectorAll(".tarjeta").forEach(t=>{
   const suya=!lineaActual||t.dataset.lineas.split(" ").includes(lineaActual);if(suya)enLinea++;
   const ver=suya&&sinAcento(t.dataset.buscar).includes(q);t.style.display=ver?"":"none";if(ver)n++;});
  s.style.display=n?"":"none";if(n)visibles++;total+=enLinea;
  s.querySelector(".conteo").textContent=n;
  const a=menu.querySelector(`a[data-sec="${s.id}"]`);if(a)a.style.display=enLinea?"":"none";});
 document.getElementById("sin-resultados").hidden=visibles>0||!total;
 document.body.classList.toggle("linea-vacia",!total);
 if(q){menu.querySelectorAll("a").forEach(x=>x.classList.remove("activo"));const st=document.getElementById("secciones-texto");if(st)st.textContent="Secciones";}
}
buscador.addEventListener("input",filtrar);
function ponerLinea(id){
 const l=LINEAS.find(x=>x.id===id)||null;
 if((l&&l.id)!==lineaActual)buscador.value="";
 lineaActual=l?l.id:null;document.body.dataset.linea=lineaActual||"";
 if(!l)return;
 document.getElementById("linea-colores").textContent=l.colores;
 document.getElementById("linea-nombre").textContent=l.nombre;
 const total=MAQUINAS.filter(m=>m.foto&&esDe(m,l.id)).length;document.getElementById("linea-texto").textContent=l.texto;document.getElementById("linea-equipo").innerHTML=`Equipo de este gimnasio <span class="conteo">${total}</span>`;
 const f=document.getElementById("linea-foto");f.hidden=!l.foto||l.tipoFoto==="maquina";if(!f.hidden){f.src=l.foto;f.alt=l.nombre;}
 document.getElementById("linea-wa").href=wa(`Hola Gym Market, quiero cotizar el gimnasio completo ${l.nombre}.`);
 filtrar();
}
// 3D listo: solo si modelo3d
document.getElementById("m-3d").onclick=async()=>{
 const visor=document.getElementById("visor"),foto=document.getElementById("m-foto");
 visor.style.display="block";foto.style.display="none";
 visor.innerHTML='<p class="visor-msg">Cargando modelo 3D…</p>';
 try{
  const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
  const {OrbitControls}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js");
  const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js");
  visor.innerHTML="";const scene=new THREE.Scene();scene.background=new THREE.Color(0xf7f9fb);
  const cam=new THREE.PerspectiveCamera(45,visor.clientWidth/visor.clientHeight,.1,100);
  const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(visor.clientWidth,visor.clientHeight);visor.appendChild(ren.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x888888,1.2));
  const luz=new THREE.DirectionalLight(0xffffff,1.5);luz.position.set(3,5,4);scene.add(luz);
  const gltf=await new GLTFLoader().loadAsync(actual.modelo3d);
  const box=new THREE.Box3().setFromObject(gltf.scene),centro=box.getCenter(new THREE.Vector3()),tam=box.getSize(new THREE.Vector3());
  gltf.scene.position.sub(centro);const esc=2.4/Math.max(tam.x,tam.y,tam.z);gltf.scene.scale.setScalar(esc);
  scene.add(gltf.scene);cam.position.set(0,1,4.5);
  const ctl=new OrbitControls(cam,ren.domElement);ctl.enableDamping=true;
  (function anim(){requestAnimationFrame(anim);ctl.update();ren.render(scene,cam);})();
 }catch(err){visor.innerHTML='<p class="visor-msg">No se pudo cargar el modelo 3D. Escríbenos por WhatsApp.</p>';}
};

const waF=document.querySelector(".wa-flotante");const waScroll=()=>waF.classList.toggle("visible",scrollY>window.innerHeight*0.55);addEventListener("scroll",waScroll,{passive:true});waScroll();

// Logo clic regresa a inicio (también sube si ya está en inicio)
document.querySelectorAll(".logo-inicio").forEach(a=>a.addEventListener("click",()=>{cerrarMenuSeguro();if(location.hash==="#/inicio"||location.hash===""||location.hash==="#")window.scrollTo({top:0,behavior:"instant"});}));
function cerrarMenuSeguro(){const pm=document.getElementById("panel-menu"),bm=document.getElementById("btn-menu");if(pm&&bm&&pm.classList.contains("abierto")){pm.classList.remove("abierto");pm.setAttribute("aria-hidden","true");bm.classList.remove("abierto");bm.setAttribute("aria-expanded","false");bm.setAttribute("aria-label","Abrir menú");}}

// Menú hamburguesa
const btnMenu=document.getElementById("btn-menu"),panelMenu=document.getElementById("panel-menu");
function cerrarMenu(){panelMenu.classList.remove("abierto");panelMenu.setAttribute("aria-hidden","true");btnMenu.classList.remove("abierto");btnMenu.setAttribute("aria-expanded","false");btnMenu.setAttribute("aria-label","Abrir menú");}
btnMenu.addEventListener("click",e=>{e.stopPropagation();const abrir=!panelMenu.classList.contains("abierto");panelMenu.classList.toggle("abierto",abrir);panelMenu.setAttribute("aria-hidden",String(!abrir));btnMenu.classList.toggle("abierto",abrir);btnMenu.setAttribute("aria-expanded",String(abrir));btnMenu.setAttribute("aria-label",abrir?"Cerrar menú":"Abrir menú");});
panelMenu.querySelectorAll("a").forEach(a=>a.addEventListener("click",cerrarMenu));
document.addEventListener("click",e=>{if(panelMenu.classList.contains("abierto")&&!panelMenu.contains(e.target))cerrarMenu();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panelMenu.classList.contains("abierto"))cerrarMenu();});
addEventListener("resize",()=>{if(innerWidth>=860)cerrarMenu();});

// Cotización: gimnasio + extras -> WhatsApp
const extrasSel=new Set(),casillas=document.querySelectorAll('input[name="extra"]'),barraCot=document.getElementById("barra-cot"),cajaCot=document.getElementById("cotizacion");let cotizaVisible=false;
function elegirPaquete(n){const o=[...document.querySelectorAll('input[name="paquete"]')].find(x=>x.value===n);if(o){o.checked=true;pintarCotizacion();}}
function pintarCotizacion(){
 const paq=document.querySelector('input[name="paquete"]:checked'),partes=[...(paq?[paq.value]:[]),...extrasSel];
 document.getElementById("canasta-resumen").textContent=partes.length?"Elegiste: "+partes.join(" + "):"Todavía no eliges nada. También puedes escribirnos y te asesoramos.";
 const url=wa(partes.length?"Hola Gym Market, quiero cotizar: "+partes.join(" + ")+".":"Hola Gym Market, quiero cotizar un gimnasio completo.");
 document.getElementById("canasta-wa").href=url;document.getElementById("barra-cot-wa").href=url;
 const n=extrasSel.size,ex=n?n+(n===1?" extra":" extras"):"";
 document.getElementById("barra-cot-texto").textContent=paq?paq.value+(ex?" + "+ex:""):ex;
 casillas.forEach(c=>c.checked=extrasSel.has(c.value));
 document.querySelectorAll(".btn-extra").forEach(b=>{const si=extrasSel.has(b.dataset.extra);b.classList.toggle("puesto",si);b.setAttribute("aria-pressed",String(si));b.textContent=si?"Agregado ✓":b.closest(".extra-detalle")?"Agregar a mi cotización":"Agregar";});
 const ver=partes.length>0&&!cotizaVisible;barraCot.hidden=!ver;document.body.classList.toggle("con-cot",ver);
}
document.getElementById("cotiza-lineas").addEventListener("change",pintarCotizacion);
const alternar=e=>{extrasSel.has(e)?extrasSel.delete(e):extrasSel.add(e);pintarCotizacion();};
casillas.forEach(c=>c.addEventListener("change",()=>alternar(c.value)));
document.querySelectorAll(".btn-extra").forEach(b=>b.addEventListener("click",()=>alternar(b.dataset.extra)));
new IntersectionObserver(es=>{cotizaVisible=es[0].isIntersecting;pintarCotizacion();}).observe(cajaCot);
document.getElementById("barra-cot-ver").addEventListener("click",e=>{if(location.hash==="#/cotizacion"){e.preventDefault();cajaCot.scrollIntoView();}});
pintarCotizacion();

// Vistas separadas: el menú abre otra vista, sin deslizar por la principal
(function(){
 const rutas={"#/inicio":"inicio","#/catalogo":"catalogo","#/como-trabajamos":"como","#/preguntas":"preguntas","#/contacto":"contacto","#inicio":"inicio","#catalogo":"catalogo","#como":"como","#preguntas":"preguntas","":"inicio","#":"inicio"};
 const vistas={como:document.querySelector(".vista-como"),preguntas:document.querySelector(".vista-preguntas"),contacto:document.querySelector(".vista-contacto")};
 let vistaActual=null;const detalles=document.querySelectorAll(".extra-detalle");
 function mostrar(vista,desplazar){
  const cambio=vista!==vistaActual;vistaActual=vista;
  document.body.dataset.vista=vista;
  const hrefs={inicio:"#/inicio",catalogo:"#/catalogo",como:"#/como-trabajamos",preguntas:"#/preguntas",contacto:"#/contacto"};
  document.querySelectorAll(".header-nav a,.panel-menu a").forEach(a=>{const es=a.getAttribute("href")===hrefs[vista];a.classList.toggle("actual",es);if(es)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  Object.entries(vistas).forEach(([k,el])=>{if(el)el.hidden=k!==vista;});
  const titulos={inicio:"Gym Market | Gimnasios completos",catalogo:"Gimnasios completos | Gym Market",como:"Cómo trabajamos | Gym Market",preguntas:"Preguntas frecuentes | Gym Market",contacto:"Contacto | Gym Market"};
  document.title=titulos[vista]||titulos.inicio;
  detalles.forEach(d=>{d.hidden=vista!=="extra"||"#/"+d.id!==location.hash;});
  if(desplazar&&(cambio||vista==="extra"))window.scrollTo({top:0,behavior:"instant"});
 }
 function ruta(){
  cerrarMenu();
  const h=location.hash;
  const m=MAQUINAS.find(x=>"#"+x.id===h);
  if(m){ponerLinea(lineaActual&&esDe(m,lineaActual)?lineaActual:LINEAS_ORDEN.find(l=>esDe(m,l.id)).id);mostrar("catalogo",false);abrir(m,false);return;}
  cerrar();
  const lin=LINEAS.find(l=>h==="#/linea-"+l.id);
  if(lin){const otra=lin.id!==lineaActual;ponerLinea(lin.id);mostrar("catalogo",true);document.title=lin.nombre+" | Gym Market";if(otra)window.scrollTo({top:0,behavior:"instant"});return;}
  if(Object.prototype.hasOwnProperty.call(rutas,h)){ponerLinea(null);mostrar(rutas[h],true);return;}
  const extra=h.startsWith("#/extra-")&&document.getElementById(h.slice(2));
  if(extra){ponerLinea(null);mostrar("extra",true);document.title=extra.querySelector("h1").textContent+" | Gym Market";return;}
  if(h==="#/extras"||h==="#/cotizacion"){if(h==="#/cotizacion"&&lineaActual)elegirPaquete(LINEAS.find(l=>l.id===lineaActual).nombre);ponerLinea(null);mostrar("inicio",false);const irA=()=>document.getElementById(h.slice(2)).scrollIntoView({behavior:"instant"});requestAnimationFrame(irA);return;}
  const sec=document.getElementById(h.slice(1));
  if(sec&&sec.closest("main")){if(!lineaActual||!sec.offsetParent&&sec.style.display==="none")ponerLinea(LINEAS.find(l=>[...sec.querySelectorAll(".tarjeta")].some(t=>t.dataset.lineas.split(" ").includes(l.id))).id);mostrar("catalogo",false);requestAnimationFrame(()=>sec.scrollIntoView({behavior:"instant"}));return;}
  ponerLinea(null);mostrar("inicio",true);
 }
 window.addEventListener("hashchange",ruta);
 window.addEventListener("popstate",ruta);
 ruta();
})();

// v25: carrusel de anuncios
(function(){
 const pista=document.getElementById("promos-pista"),puntos=document.querySelectorAll("#promos-puntos span");
 if(pista){
  const total=pista.children.length;let i=0,pausa=false,t;
  const ir=n=>{i=(n+total)%total;pista.scrollTo({left:pista.clientWidth*i+12*i,behavior:"smooth"});};
  pista.addEventListener("scroll",()=>{const n=Math.round(pista.scrollLeft/(pista.clientWidth+12));if(n!==i)i=n;puntos.forEach((p,k)=>p.classList.toggle("activo",k===i));},{passive:true});
  ["pointerdown","touchstart","mouseenter","focusin"].forEach(ev=>pista.addEventListener(ev,()=>{pausa=true;},{passive:true}));
  pista.addEventListener("mouseleave",()=>{pausa=false;});
  const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!quieto)t=setInterval(()=>{if(!pausa&&document.body.dataset.vista!=="catalogo"&&!document.hidden&&!(modal&&modal.classList.contains("abierto")))ir(i+1);},5000);
 }
})();

