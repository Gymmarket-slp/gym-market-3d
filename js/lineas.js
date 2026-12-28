// Las líneas de gimnasio. La primera es la prioridad.
// foto: foto general del gimnasio (img/...). Si está vacía, la tarjeta se ve sin foto.
const LINEAS=[
 {
  "id": "negra",
  "nombre": "Black Edition Basic",
  "colores": "Negro con blanco",
  "texto": "Un gimnasio completo en negro con blanco, de estilo sobrio y moderno.",
  "foto": "",
  "tipoFoto": "general"
 },
 {
  "id": "azul",
  "nombre": "Blue Edition Pro",
  "colores": "Azul con blanco",
  "texto": "Un gimnasio completo en azul con blanco, con equipo de fuerza, cardio y peso libre.",
  "foto": "fotos/incline-press-hammer.webp",
  "tipoFoto": "maquina"
 }
];
// El paquete es solo equipo; lo demás es extra con costo aparte
const PAQUETE=[
 {"titulo": "Paquete: equipo", "texto": "Fuerza, cardio y peso libre. Esto es lo que incluye el paquete."},
 {"titulo": "Extra: control de acceso", "texto": "La entrada de tu gimnasio. Costo extra."},
 {"titulo": "Extra: audio y cámaras", "texto": "Sonido, video y cámaras para tu espacio. Costo extra."},
 {"titulo": "Envío e instalación", "texto": "Se cotiza según tu estado y el acceso a tu espacio."}
];
