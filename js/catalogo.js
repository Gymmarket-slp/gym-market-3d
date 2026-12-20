const SECCIONES=["Pecho","Espalda","Hombro","Brazo","Pierna y glúteo","Abdomen y espalda baja","Cardio","Peso libre"];
const MAQUINAS=[
 {
  "id": "press-de-pecho",
  "buscar": "chest press",
  "nombre": "Press de pecho",
  "marca": "Hoist",
  "seccion": "Pecho",
  "foto": "fotos/press-pecho.webp",
  "modelo3d": "",
  "musculos": "Pectorales, hombros y tríceps",
  "caracteristicas": [
   "Desarrollo de pectorales, hombros y tríceps con movimiento guiado."
  ]
 },
 {
  "id": "pec-fly",
  "nombre": "Pec fly",
  "marca": "Precor",
  "seccion": "Pecho",
  "foto": "fotos/pec-fly.webp",
  "modelo3d": "",
  "musculos": "Pectoral",
  "caracteristicas": [
   "Aislamiento del pectoral para mayor definición y fuerza."
  ]
 },
 {
  "id": "crossover",
  "nombre": "Crossover",
  "marca": "Precor",
  "seccion": "Pecho",
  "foto": "fotos/crossover.webp",
  "modelo3d": "",
  "musculos": "Pecho, hombros, espalda y brazos (multifuncional)",
  "caracteristicas": []
 },
 {
  "id": "press-inclinado",
  "buscar": "incline press",
  "nombre": "Press inclinado",
  "marca": "Hammer Strength",
  "seccion": "Pecho",
  "foto": "fotos/incline-press-hammer.webp",
  "modelo3d": "",
  "musculos": "Pecho superior, hombros y tríceps",
  "caracteristicas": []
 },
 {
  "id": "jalon-al-pecho",
  "buscar": "lat pulldown",
  "nombre": "Jalón al pecho",
  "marca": "Life Fitness",
  "seccion": "Espalda",
  "foto": "fotos/lat-pulldown.webp",
  "modelo3d": "",
  "musculos": "Espalda (dorsales) y bíceps",
  "caracteristicas": []
 },
 {
  "id": "dominadas-y-fondos-asistidos",
  "nombre": "Dominadas y fondos asistidos",
  "marca": "",
  "seccion": "Espalda",
  "foto": "fotos/dip-chin-asistida.webp",
  "modelo3d": "",
  "musculos": "Espalda, bíceps, pecho y tríceps",
  "caracteristicas": []
 },
 {
  "id": "press-de-hombro-hoist",
  "buscar": "shoulder press",
  "nombre": "Press de hombro",
  "marca": "Hoist",
  "seccion": "Hombro",
  "foto": "fotos/press-hombro.webp",
  "modelo3d": "",
  "musculos": "Hombros y tríceps",
  "caracteristicas": [
   "Desarrollo de deltoides y tríceps con empuje guiado."
  ]
 },
 {
  "id": "press-de-hombro-hammer-strength",
  "nombre": "Press de hombro",
  "marca": "Hammer Strength",
  "seccion": "Hombro",
  "foto": "fotos/shoulder-press-hammer.webp",
  "modelo3d": "",
  "musculos": "Hombros y tríceps",
  "caracteristicas": []
 },
 {
  "id": "curl-de-biceps",
  "buscar": "biceps curl",
  "nombre": "Curl de bíceps",
  "marca": "",
  "seccion": "Brazo",
  "foto": "fotos/curl-biceps-asistido.webp",
  "modelo3d": "",
  "musculos": "Bíceps",
  "caracteristicas": []
 },
 {
  "id": "curl-de-biceps-unilateral",
  "nombre": "Curl de bíceps unilateral",
  "marca": "Hammer Strength",
  "seccion": "Brazo",
  "foto": "fotos/biceps-curl-hammer-unilateral.webp",
  "modelo3d": "",
  "musculos": "Bíceps",
  "caracteristicas": []
 },
 {
  "id": "extension-de-triceps-unilateral",
  "buscar": "triceps extension",
  "nombre": "Extensión de tríceps unilateral",
  "marca": "Hammer Strength",
  "seccion": "Brazo",
  "foto": "fotos/triceps-extension-unilateral-hammer.webp",
  "modelo3d": "",
  "musculos": "Tríceps",
  "caracteristicas": []
 },
 {
  "id": "hip-glute",
  "nombre": "Hip & glute",
  "marca": "Life Fitness",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/hip-glute.webp",
  "modelo3d": "",
  "musculos": "Glúteos",
  "caracteristicas": []
 },
 {
  "id": "prensa-pendulo",
  "nombre": "Prensa péndulo",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/leg-press-pendulo.webp",
  "modelo3d": "",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": []
 },
 {
  "id": "prensa-hack",
  "buscar": "hack squat, hack slide",
  "nombre": "Prensa hack",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/hack-slide-prensa-hack.webp",
  "modelo3d": "",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": []
 },
 {
  "id": "pantorrilla-sentado",
  "buscar": "calf, costurera",
  "nombre": "Pantorrilla sentado",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/pantorrilla-calf-costurera.webp",
  "modelo3d": "",
  "musculos": "Pantorrillas",
  "caracteristicas": []
 },
 {
  "id": "sentadilla-perfecta",
  "nombre": "Sentadilla perfecta",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/sentadilla-perfecta.webp",
  "modelo3d": "",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": []
 },
 {
  "id": "patada-de-gluteo",
  "buscar": "glute",
  "nombre": "Patada de glúteo",
  "marca": "Life Fitness",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/extension-gluteo-recta.webp",
  "modelo3d": "",
  "musculos": "Glúteos e isquiotibiales",
  "caracteristicas": []
 },
 {
  "id": "extension-de-pierna",
  "buscar": "leg extension",
  "nombre": "Extensión de pierna",
  "marca": "Hoist",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/leg-extension.webp",
  "modelo3d": "",
  "musculos": "Cuádriceps",
  "caracteristicas": []
 },
 {
  "id": "prensa-de-pierna",
  "buscar": "leg press",
  "nombre": "Prensa de pierna",
  "marca": "Hoist",
  "seccion": "Pierna y glúteo",
  "foto": "fotos/leg-press.webp",
  "modelo3d": "",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": [
   "Desarrollo de cuádriceps y glúteos con carga progresiva."
  ]
 },
 {
  "id": "leg-curl",
  "nombre": "Leg Curl",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "foto": "",
  "modelo3d": "",
  "musculos": "Isquiotibiales",
  "caracteristicas": [
   "Fortalecimiento de isquiotibiales con movimiento controlado."
  ]
 },
 {
  "id": "hiperextension-ghd",
  "nombre": "Hiperextensión GHD",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/hiperextension-ghd.webp",
  "modelo3d": "",
  "musculos": "Espalda baja, glúteos e isquiotibiales",
  "caracteristicas": [
   "Fortalecimiento de espalda baja, glúteos e isquiotibiales."
  ]
 },
 {
  "id": "roc-it-abs",
  "nombre": "ROC-IT Abs",
  "marca": "Hoist",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/roc-abs.webp",
  "modelo3d": "",
  "musculos": "Abdomen y core",
  "caracteristicas": [
   "Trabajo abdominal controlado para fortalecer el core."
  ]
 },
 {
  "id": "rotary-torso",
  "nombre": "Rotary torso",
  "marca": "Precor",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/rotary-torso.webp",
  "modelo3d": "",
  "musculos": "Oblicuos y abdomen",
  "caracteristicas": []
 },
 {
  "id": "abscoaster",
  "nombre": "AbsCoaster",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/abscoaster.webp",
  "modelo3d": "",
  "musculos": "Abdomen",
  "caracteristicas": []
 },
 {
  "id": "banco-de-abdominales",
  "buscar": "ab crunch",
  "nombre": "Banco de abdominales",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/ab-crunch-bench.webp",
  "modelo3d": "",
  "musculos": "Abdomen",
  "caracteristicas": []
 },
 {
  "id": "elevacion-de-rodillas",
  "buscar": "vertical knee raise, captain chair",
  "nombre": "Elevación de rodillas",
  "marca": "Precor",
  "seccion": "Abdomen y espalda baja",
  "foto": "fotos/vertical-knee-raise.webp",
  "modelo3d": "",
  "musculos": "Abdomen (también permite fondos para pecho y tríceps)",
  "caracteristicas": []
 },
 {
  "id": "caminadora",
  "buscar": "treadmill, banda",
  "nombre": "Caminadora",
  "marca": "",
  "seccion": "Cardio",
  "foto": "fotos/caminadora.webp",
  "modelo3d": "",
  "musculos": "Piernas y sistema cardiovascular",
  "caracteristicas": [
   "Para caminar, trotar o correr con control de velocidad e inclinación."
  ]
 },
 {
  "id": "eliptica",
  "buscar": "elliptical",
  "nombre": "Elíptica",
  "marca": "",
  "seccion": "Cardio",
  "foto": "fotos/eliptica.webp",
  "modelo3d": "",
  "musculos": "Todo el cuerpo",
  "caracteristicas": [
   "Cardio de bajo impacto que protege articulaciones y trabaja todo el cuerpo."
  ]
 },
 {
  "id": "escalera-stairmaster",
  "buscar": "stairmaster, escaladora",
  "nombre": "Escalera StairMaster",
  "marca": "",
  "seccion": "Cardio",
  "foto": "fotos/escalera-stairmaster.webp",
  "modelo3d": "",
  "musculos": "Piernas y glúteos",
  "caracteristicas": [
   "Entrenamiento cardiovascular de alta intensidad para piernas y glúteos."
  ]
 },
 {
  "id": "rack-de-barras-fijas",
  "nombre": "Rack de barras fijas",
  "marca": "Hoist",
  "seccion": "Peso libre",
  "foto": "fotos/rack-barras-fijas.webp",
  "modelo3d": "",
  "musculos": "Almacenamiento de barras",
  "caracteristicas": []
 },
 {
  "id": "banca-ajustable",
  "buscar": "adjustable bench",
  "nombre": "Banca ajustable",
  "marca": "Cybex",
  "seccion": "Peso libre",
  "foto": "fotos/banca-posiciones.webp",
  "modelo3d": "",
  "musculos": "Pecho, hombros y brazos (ejercicios con mancuerna)",
  "caracteristicas": []
 },
 {
  "id": "banca-con-respaldo-vertical",
  "nombre": "Banca con respaldo vertical",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/banca-utilitaria.webp",
  "modelo3d": "",
  "musculos": "Hombros y brazos (ejercicios sentado)",
  "caracteristicas": []
 },
 {
  "id": "rack-para-sentadilla",
  "buscar": "squat rack",
  "nombre": "Rack para sentadilla",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/rack-sentadilla-libre.webp",
  "modelo3d": "",
  "musculos": "Piernas y ejercicios con barra",
  "caracteristicas": []
 },
 {
  "id": "juego-de-mancuernas-con-rack",
  "buscar": "dumbbells, pesas",
  "nombre": "Juego de mancuernas con rack",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/mancuernas-rosas-rack.webp",
  "modelo3d": "",
  "musculos": "Todo el cuerpo",
  "caracteristicas": []
 },
 {
  "id": "banca-plana-olimpica",
  "nombre": "Banca plana olímpica",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/banca-plana-barra.webp",
  "modelo3d": "",
  "musculos": "Pecho, hombros y tríceps",
  "caracteristicas": []
 },
 {
  "id": "banca-inclinada-olimpica",
  "nombre": "Banca inclinada olímpica",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/banca-inclinada.webp",
  "modelo3d": "",
  "musculos": "Pecho superior, hombros y tríceps",
  "caracteristicas": []
 },
 {
  "id": "rack-de-discos",
  "nombre": "Rack de discos",
  "marca": "",
  "seccion": "Peso libre",
  "foto": "fotos/rack-discos.webp",
  "modelo3d": "",
  "musculos": "Almacenamiento de discos olímpicos",
  "caracteristicas": [
   "Almacenamiento ordenado y seguro para discos olímpicos."
  ]
  },
 {
  "id": "discos",
  "buscar": "plates, discos, pesas",
  "nombre": "Discos olímpicos",
  "seccion": "Peso libre",
  "foto": "fotos/discos.webp",
  "modelo3d": "",
  "musculos": "Todo el cuerpo (ejercicios con barra)",
  "caracteristicas": []
 }
];
