const WHATSAPP="524444163561";
const wa=m=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));
document.getElementById("anio").textContent=new Date().getFullYear();
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function cargarFoto(img,path){img.onerror=()=>{img.onerror=null;img.alt="Foto próximamente";};img.src=path.startsWith("fotos/")?path+"?v=68":path;}
document.querySelectorAll("img[data-foto]").forEach(i=>cargarFoto(i,i.dataset.foto));
// Líneas de gimnasio: una máquina sin "linea" es de Blue Edition; "ambas" sale en las dos
const lineaDe=m=>m.linea||"azul",esDe=(m,l)=>lineaDe(m)==="ambas"||lineaDe(m)===l;
let lineaActual=null;
// Un gimnasio sin fotos se muestra después; cuando tenga fotos vuelve a su lugar solo
const conFotos=l=>!!l.foto||MAQUINAS.some(m=>m.foto&&lineaDe(m)===l.id),LINEAS_ORDEN=[...LINEAS].sort((a,b)=>conFotos(b)-conFotos(a));
document.getElementById("lineas-grid").innerHTML=LINEAS_ORDEN.map((l,i)=>`<a class="linea linea-${l.id}${i?"":" linea-principal"}${conFotos(l)?"":" linea-pendiente"}" href="#/linea-${l.id}"><div class="linea-img ${l.tipoFoto==="maquina"?"es-maquina":""}">${l.foto?`<img src="${l.foto}" alt="${l.nombre}" loading="lazy">`:""}</div>${conFotos(l)?"":`<span class="linea-aviso">Próximamente</span>`}<div class="linea-info"><p>${l.colores}</p><h3>${l.nombre}</h3><span>${conFotos(l)?"Ver el equipo":"Avísame cuando esté disponible"}</span></div></a>`).join("");
document.getElementById("paquete-grid").innerHTML=PAQUETE.map(p=>`<article><h3>${p.titulo}</h3><p>${p.texto}</p></article>`).join("");
const menu=document.getElementById("menu"),main=document.getElementById("catalogo");
SECCIONES.forEach(sec=>{
 const ms=MAQUINAS.filter(m=>m.seccion===sec&&m.foto);if(!ms.length)return;
 const a=document.createElement("a");a.href="#"+slug(sec);a.textContent=sec;a.dataset.sec=slug(sec);menu.appendChild(a);
 const s=document.createElement("section");s.id=slug(sec);
 s.innerHTML=`<div class="fila-cabeza"><h2>${sec} <span class="conteo">${ms.length}</span></h2><div class="fila-control"><button class="ver-todas" type="button" aria-expanded="false">Ver todas</button><button class="fila-flecha" type="button" data-mover="-1" aria-label="Ver anteriores de ${sec}">‹</button><button class="fila-flecha" type="button" data-mover="1" aria-label="Ver más de ${sec}">›</button></div></div><div class="grid"></div>`;const grid=s.querySelector(".grid");
 ms.forEach((m,idx)=>{
  const b=document.createElement("article");b.className="tarjeta";
  b.innerHTML=`<button class="tarjeta-abrir" type="button">${m.modelo3d?`<span class="badge3d">3D</span>`:""}${m.foto?`<div class="foto-wrap"><img ${(sec!==SECCIONES[0]||idx>=4)?'loading="lazy"':""} alt="${m.nombre}${m.marca?" "+m.marca:""}"></div>`:`<div class="sin-foto">Foto próximamente</div>`}<h3>${m.nombre}</h3><p class="marca">${m.marca||""}</p></button>`;
  if(m.foto)cargarFoto(b.querySelector("img"),m.foto);
  b.dataset.buscar=(m.nombre+' '+(m.marca||'')+' '+(m.buscar||'')+' '+m.seccion+' '+(m.ejercicio||m.uso||'')).toLowerCase();b.dataset.lineas=LINEAS.filter(l=>esDe(m,l.id)).map(l=>l.id).join(" ");b.querySelector(".tarjeta-abrir").onclick=()=>abrir(m,true);grid.appendChild(b);
 });
 main.appendChild(s);
});
// Cada sección es una fila que se desliza; "Ver todas" la abre completa
function ajustarFilas(){document.querySelectorAll("main section").forEach(s=>{const g=s.querySelector(".grid");if(!g.clientWidth)return;const abierta=s.classList.contains("abierta"),sobra=g.scrollWidth>g.clientWidth+4;
 s.classList.toggle("cabe",!abierta&&!sobra);const [a,b]=s.querySelectorAll(".fila-flecha");a.disabled=g.scrollLeft<4;b.disabled=g.scrollLeft>g.scrollWidth-g.clientWidth-4;});}
main.addEventListener("click",e=>{const b=e.target.closest(".ver-todas,.fila-flecha");if(!b)return;const s=b.closest("section"),g=s.querySelector(".grid");
 if(b.dataset.mover)g.scrollBy({left:b.dataset.mover*g.clientWidth*.9,behavior:"smooth"});
 else{const si=s.classList.toggle("abierta");b.textContent=si?"Ver menos":"Ver todas";b.setAttribute("aria-expanded",String(si));if(!si){g.scrollLeft=0;s.scrollIntoView({behavior:"instant"});}ajustarFilas();}});
main.addEventListener("scroll",ajustarFilas,{passive:true,capture:true});addEventListener("resize",ajustarFilas);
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
// Extras: si tienen productos, su apartado muestra un catálogo igual al de los gimnasios
const PRODUCTOS=[];
Object.entries(EXTRAS_CATALOGO).forEach(([k,x])=>{
 const ps=x.productos.filter(p=>p.foto),d=document.getElementById("extra-"+k),card=document.querySelector(`.extra-card[data-extra-id="${k}"]`);
 if(x.portada){card.classList.add("con-foto");card.querySelector(".extra-icono").insertAdjacentHTML("beforebegin",`<a class="extra-foto" href="#/extra-${k}" tabindex="-1" aria-hidden="true"><img src="${x.portada}" alt="" loading="lazy"></a>`);}
 if(!ps.length)return;
 d.classList.add("con-productos");card.querySelector('a[href^="#/extra-"]:not(.extra-foto)').textContent="Ver productos";d.querySelector(".conteo").textContent=ps.length;
 ps.forEach(p=>{const m={...p,tipo:"accesorio",extra:k,paquete:x.paquete};PRODUCTOS.push(m);
  const t=document.createElement("article");t.className="tarjeta";t.innerHTML=`<button class="tarjeta-abrir" type="button"><div class="foto-wrap"><img alt="${p.nombre}" loading="lazy"></div><h3>${p.nombre}</h3><p class="marca">${p.marca||""}</p></button>`;
  cargarFoto(t.querySelector("img"),p.foto);t.querySelector("button").onclick=()=>abrir(m,true);d.querySelector(".grid").appendChild(t);});
});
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
 cerrar3D();document.getElementById("m-3d").style.display=m.modelo3d?"":"none";
 const mwa=document.getElementById("m-wa");mwa.textContent="Preguntar por WhatsApp";mwa.href=wa(`Hola Gym Market, tengo una duda sobre ${m.nombre}${m.marca?" "+m.marca:""}${m.extra?", del "+m.paquete.toLowerCase():lineaActual?", del gimnasio completo "+LINEAS.find(l=>l.id===lineaActual).nombre:""}.`);
 [["m-l1-titulo","m-l1"],["m-l2-titulo","m-l2"]].forEach(([t,p])=>{const v=!document.getElementById(p).textContent;document.getElementById(t).hidden=v;document.getElementById(p).hidden=v;});car.previousElementSibling.hidden=!car.innerHTML;
 document.getElementById("m-incluida").textContent=m.extra?"Parte del "+m.paquete.toLowerCase():lineaActual?"Incluida en "+LINEAS.find(l=>l.id===lineaActual).nombre:"";pintarBotones();
 modal.classList.add("abierto");document.body.style.overflow="hidden";modal.scrollTop=0;
 if(push)history.pushState({modal:true},"","#"+m.id);
}
function cerrar(){cerrar3D();modal.classList.remove("abierto");document.body.style.overflow="";if(window.resetZoom)resetZoom();}
function cerrarModal(){if(history.state&&history.state.modal)history.back();else{cerrar();history.replaceState(null,"",actual&&actual.extra?"#/extra-"+actual.extra:"#/linea-"+(lineaActual||LINEAS[0].id));}}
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
 media.addEventListener("wheel",e=>{if(media.classList.contains("en3d"))return;e.preventDefault();const c=centro(e),antes=esc;
  esc*=e.deltaY<0?1.15:1/1.15;limitar();
  tx=c.x-(c.x-tx)*(esc/antes);ty=c.y-(c.y-ty)*(esc/antes);limitar();aplicar();},{passive:false});
 media.addEventListener("pointerdown",e=>{if(media.classList.contains("en3d"))return;media.setPointerCapture(e.pointerId);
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
 const soltar=e=>{if(!pts.has(e.pointerId))return;const eraToque=pts.size===1&&!movido;pts.delete(e.pointerId);
  ini=pts.size?{esc,tx,ty,pts:[...pts.values()]}:null;
  if(eraToque&&e.pointerType!=="mouse"){/* doble toque abajo */}
  if(eraToque&&e.pointerType==="mouse"){esc=esc>1?1:2.5;limitar();aplicar();}};
 media.addEventListener("pointerup",soltar);media.addEventListener("pointercancel",soltar);
 let ultimoToque=0;
 media.addEventListener("touchend",e=>{if(media.classList.contains("en3d"))return;if(e.touches.length)return;const ahora=Date.now();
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
   const ver=suya&&q.split(/\s+/).every(p=>sinAcento(t.dataset.buscar).includes(p));t.style.display=ver?"":"none";if(ver)n++;});
  s.style.display=n?"":"none";if(n)visibles++;total+=enLinea;
  s.querySelector(".conteo").textContent=n;
  const a=menu.querySelector(`a[data-sec="${s.id}"]`);if(a)a.style.display=enLinea?"":"none";});
 document.getElementById("sin-resultados").hidden=visibles>0||!total;
 document.body.classList.toggle("linea-vacia",!total);document.body.classList.toggle("buscando",!!q);requestAnimationFrame(ajustarFilas);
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
 const total=MAQUINAS.filter(m=>m.foto&&esDe(m,l.id)).length;document.getElementById("linea-texto").textContent=l.texto;const cuantas=f=>MAQUINAS.filter(m=>m.foto&&esDe(m,l.id)&&f(m.seccion)).length,otras=["Cardio","Peso libre","Bancas y racks"];
 document.getElementById("linea-cifras").innerHTML=[["Fuerza",cuantas(s=>!otras.includes(s))],...otras.map(o=>[o,cuantas(s=>s===o)])].filter(x=>x[1]).map(([n,c])=>`<li><strong>${c}</strong>${n}</li>`).join("");
 document.getElementById("linea-avisame").href=wa(`Hola Gym Market, avísenme cuando esté disponible ${l.nombre}.`);document.getElementById("linea-equipo").innerHTML=`Equipo incluido <span class="conteo">${total}</span>`;
 const f=document.getElementById("linea-foto");f.hidden=!l.foto||l.tipoFoto==="maquina";if(!f.hidden){f.src=l.foto;f.alt=l.nombre;}
 document.getElementById("linea-wa").href=wa(`Hola Gym Market, quiero cotizar el gimnasio completo ${l.nombre}.`);
 filtrar();
}
// 3D: se carga solo cuando el cliente lo pide y se apaga al cerrar la ficha
let vista3d=null,turno3d=0;
function cerrar3D(){turno3d++;if(vista3d){vista3d();vista3d=null;}const v=document.getElementById("visor");v.innerHTML="";v.style.display="none";document.getElementById("m-media").classList.remove("en3d");document.getElementById("visor-ayuda").hidden=true;document.getElementById("m-3d").textContent="Ver en 3D";}
document.getElementById("m-3d").onclick=async()=>{
 const media=document.getElementById("m-media"),visor=document.getElementById("visor"),foto=document.getElementById("m-foto"),btn=document.getElementById("m-3d");
 if(media.classList.contains("en3d")){cerrar3D();foto.style.display="block";return;}
 if(window.resetZoom)resetZoom();
 const turno=++turno3d,m=actual;media.classList.add("en3d");visor.style.display="block";foto.style.display="none";btn.textContent="Ver foto";modal.scrollTo({top:0,behavior:"smooth"});
 visor.innerHTML='<p class="visor-msg">Cargando modelo 3D…</p>';
 try{
  const {montar}=await import("./visor3d.js?v=68");
  const quitar=await montar(visor,m.modelo3d,p=>{const t=visor.querySelector(".visor-msg");if(t&&turno===turno3d)t.textContent=`Cargando modelo 3D… ${p}%`;},()=>turno===turno3d);
  if(turno!==turno3d){if(quitar)quitar();return;}
  vista3d=quitar;document.getElementById("visor-ayuda").hidden=false;
 }catch(err){if(turno===turno3d)visor.innerHTML='<p class="visor-msg">No se pudo cargar el modelo 3D. Toca "Ver foto" o escríbenos por WhatsApp.</p>';}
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

// Mi cotización: un gimnasio completo más extras; al final abre WhatsApp. Las máquinas no se venden por separado. Se guarda en el dispositivo del cliente
const EXTRAS=["Paquete de audio","Paquete de cámaras y video","Paquete de control de acceso"],LLAVE="gm-cotizacion";
const iconoExtra=c=>{const b=[...document.querySelectorAll(".extra-card .btn-extra")].find(x=>"e-"+x.dataset.extra===c);return b?b.closest(".extra-card").querySelector(".extra-icono").innerHTML:"";};
const lista=new Set(),$=id=>document.getElementById(id);
function datoDe(c){const t=c[0],id=c.slice(2);
 if(t==="g"){const l=LINEAS.find(x=>x.id===id);return l&&conFotos(l)&&{nombre:"Gimnasio completo "+l.nombre,detalle:"Todo el equipo incluido",foto:l.foto,url:"#/linea-"+id};}
 return EXTRAS.includes(id)&&{nombre:id,detalle:"Extra"};}
function poner(c){if(c[0]==="g")[...lista].forEach(x=>{if(x[0]==="g")lista.delete(x);});lista.add(c);}
try{const g=JSON.parse(localStorage.getItem(LLAVE)||"[]");if(Array.isArray(g))g.forEach(c=>{if(typeof c==="string"&&datoDe(c))poner(c);});}catch(e){}
const claveLinea=()=>"g-"+lineaActual;
function alternar(c){lista.has(c)?lista.delete(c):poner(c);pintarCotizacion();}
function boton(b,c,texto){const si=lista.has(c);b.classList.toggle("puesto",si);b.setAttribute("aria-pressed",String(si));b.textContent=si?(c[0]==="g"?"Gimnasio agregado ✓":"Agregado ✓"):texto;}
function pintarBotones(){
 document.querySelectorAll(".btn-extra").forEach(b=>boton(b,"e-"+b.dataset.extra,b.closest(".extra-detalle")?"Agregar a mi cotización":"Agregar"));
 if(actual&&actual.extra)boton($("m-agregar"),"e-"+actual.paquete,"Agregar a mi cotización");
 if(lineaActual)["linea-agregar","linea-agregar-final","m-agregar"].forEach(i=>boton($(i),claveLinea(),"Agregar gimnasio completo"));
}
const orden=()=>[...lista].sort((a,b)=>(b[0]==="g")-(a[0]==="g"));
function enlaceCot(){const c=$("cot-ciudad").value.trim();
 $("cot-wa").href=wa("Hola Gym Market, quiero cotizar:\n\n"+orden().map(k=>"• "+datoDe(k).nombre).join("\n")+(c?"\n\nCiudad: "+c:""));}
function pintarCotizacion(){
 try{localStorage.setItem(LLAVE,JSON.stringify([...lista]));}catch(e){}
 const total=lista.size,ex=[...lista].filter(c=>c[0]==="e").length,txt=[total>ex?"1 gimnasio":"",ex?ex+(ex===1?" extra":" extras"):""].filter(Boolean).join(" + ");
 $("carrito-num").textContent=total;$("carrito-num").hidden=!total;$("barra-cot-texto").textContent=txt;$("cot-total").textContent=txt;
 document.querySelectorAll("[data-cotizar]").forEach(a=>a.setAttribute("href",total?"#/cotizacion":"#/catalogo"));
 $("cot-vacia").hidden=total>0;$("cot-llena").hidden=!total;
 $("cot-lista").innerHTML=orden().map(c=>{const d=datoDe(c);
  return`<li data-clave="${c}"><div class="cot-foto">${d.foto?`<img src="${d.foto}" alt="" class="general">`:iconoExtra(c)}</div><div class="cot-nombre">${d.url?`<a href="${d.url}">${d.nombre}</a>`:`<strong>${d.nombre}</strong>`}<span>${d.detalle||""}</span></div><button class="cot-quitar" type="button" data-quitar aria-label="Quitar ${d.nombre}">Quitar</button></li>`;}).join("");
 const faltan=EXTRAS.filter(e=>!lista.has("e-"+e));document.querySelector(".cot-extras").hidden=!faltan.length;
 $("cot-extras").innerHTML=faltan.map(e=>`<button class="btn btn-linea" type="button" data-sumar="${e}">+ ${e.replace("Paquete de ","").replace(/^./,x=>x.toUpperCase())}</button>`).join("");
 enlaceCot();pintarBotones();pintarBarra();
}
function pintarBarra(){const ver=lista.size>0&&document.body.dataset.vista!=="cotizacion";$("barra-cot").hidden=!ver;document.body.classList.toggle("con-cot",ver);}
$("cot-lista").addEventListener("click",e=>{const li=e.target.closest("li"),b=e.target.closest("button");if(!li||!b)return;lista.delete(li.dataset.clave);pintarCotizacion();});
$("cot-extras").addEventListener("click",e=>{const b=e.target.closest("[data-sumar]");if(b)alternar("e-"+b.dataset.sumar);});
$("cot-ciudad").addEventListener("input",enlaceCot);
$("cot-vaciar").addEventListener("click",()=>{lista.clear();pintarCotizacion();window.scrollTo({top:0,behavior:"instant"});});
["linea-agregar","linea-agregar-final"].forEach(i=>$(i).addEventListener("click",()=>alternar(claveLinea())));
$("m-agregar").addEventListener("click",()=>alternar(actual&&actual.extra?"e-"+actual.paquete:claveLinea()));
document.querySelectorAll(".btn-extra").forEach(b=>b.addEventListener("click",()=>alternar("e-"+b.dataset.extra)));

// Vistas separadas: el menú abre otra vista, sin deslizar por la principal
(function(){
 const rutas={"#/inicio":"inicio","#/catalogo":"catalogo","#/como-trabajamos":"como","#/preguntas":"preguntas","#/contacto":"contacto","#/cotizacion":"cotizacion","#inicio":"inicio","#catalogo":"catalogo","#como":"como","#preguntas":"preguntas","":"inicio","#":"inicio"};
 const vistas={como:document.querySelector(".vista-como"),preguntas:document.querySelector(".vista-preguntas"),contacto:document.querySelector(".vista-contacto"),cotizacion:document.querySelector(".vista-cotizacion")};
 let vistaActual=null,extraVisto="",extraAnterior="";const detalles=document.querySelectorAll(".extra-detalle");
 function mostrar(vista,desplazar){
  const cambio=vista!==vistaActual;vistaActual=vista;
  document.body.dataset.vista=vista;
  const hrefs={inicio:"#/inicio",catalogo:"#/catalogo",como:"#/como-trabajamos",preguntas:"#/preguntas",contacto:"#/contacto",cotizacion:"#/cotizacion"};
  document.querySelectorAll(".header-nav a,.panel-menu a").forEach(a=>{const es=a.getAttribute("href")===hrefs[vista];a.classList.toggle("actual",es);if(es)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  Object.entries(vistas).forEach(([k,el])=>{if(el)el.hidden=k!==vista;});
  const titulos={inicio:"Gym Market | Gimnasios completos",catalogo:"Gimnasios completos | Gym Market",como:"Cómo trabajamos | Gym Market",preguntas:"Preguntas frecuentes | Gym Market",contacto:"Contacto | Gym Market",cotizacion:"Mi cotización | Gym Market"};
  pintarBotones();pintarBarra();requestAnimationFrame(ajustarFilas);
  document.title=titulos[vista]||titulos.inicio;
  detalles.forEach(d=>{d.hidden=vista!=="extra"||d.id!==extraVisto;});
  if(desplazar&&(cambio||vista==="extra"&&extraVisto!==extraAnterior))window.scrollTo({top:0,behavior:"instant"});
 }
 function ruta(){
  cerrarMenu();
  const h=location.hash;
  const m=MAQUINAS.find(x=>"#"+x.id===h);
  if(m){ponerLinea(lineaActual&&esDe(m,lineaActual)?lineaActual:LINEAS_ORDEN.find(l=>esDe(m,l.id)).id);mostrar("catalogo",false);abrir(m,false);return;}
  const pe=PRODUCTOS.find(x=>"#"+x.id===h);
  if(pe){ponerLinea(null);extraAnterior=extraVisto;extraVisto="extra-"+pe.extra;mostrar("extra",false);abrir(pe,false);return;}
  cerrar();
  const lin=LINEAS.find(l=>h==="#/linea-"+l.id);
  if(lin){const otra=lin.id!==lineaActual;ponerLinea(lin.id);mostrar("catalogo",true);document.title=lin.nombre+" | Gym Market";if(otra)window.scrollTo({top:0,behavior:"instant"});return;}
  if(Object.prototype.hasOwnProperty.call(rutas,h)){ponerLinea(null);mostrar(rutas[h],true);return;}
  const extra=h.startsWith("#/extra-")&&document.getElementById(h.slice(2));
  if(extra){ponerLinea(null);extraAnterior=extraVisto;extraVisto=extra.id;mostrar("extra",true);document.title=extra.querySelector("h1").textContent+" | Gym Market";return;}
  if(h==="#/extras"){ponerLinea(null);mostrar("inicio",false);requestAnimationFrame(()=>document.getElementById("extras").scrollIntoView({behavior:"instant"}));return;}
  const sec=document.getElementById(h.slice(1));
  if(sec&&sec.closest("main")){if(!lineaActual||!sec.offsetParent&&sec.style.display==="none")ponerLinea(LINEAS.find(l=>[...sec.querySelectorAll(".tarjeta")].some(t=>t.dataset.lineas.split(" ").includes(l.id))).id);mostrar("catalogo",false);requestAnimationFrame(()=>sec.scrollIntoView({behavior:"instant"}));return;}
  ponerLinea(null);mostrar("inicio",true);
 }
 pintarCotizacion();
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
  document.querySelector(".promo-flecha.previa").onclick=()=>{pausa=true;ir(i-1);};document.querySelector(".promo-flecha.sigue").onclick=()=>{pausa=true;ir(i+1);};
  const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!quieto)t=setInterval(()=>{if(!pausa&&document.body.dataset.vista!=="catalogo"&&!document.hidden&&!(modal&&modal.classList.contains("abierto")))ir(i+1);},6000);
 }
})();

