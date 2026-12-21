const SECCIONES=["Pecho", "Espalda", "Hombro", "Brazo", "Pierna y glúteo", "Abdomen y espalda baja", "Cardio", "Peso libre", "Bancas y racks"];
const MAQUINAS=[
 {
  "id": "press-de-pecho",
  "buscar": "chest press",
  "nombre": "Press de pecho",
  "marca": "Hoist",
  "seccion": "Pecho",
  "tipo": "maquina",
  "foto": "fotos/press-pecho.webp",
  "modelo3d": "",
  "ejercicio": "Press de pecho sentado",
  "musculos": "Pectorales, hombros y tríceps",
  "caracteristicas": [
   "Movimiento guiado que protege hombros y codos",
   "Respaldo y asiento ajustables",
   "Ideal para principiantes y avanzados"
  ]
 },
 {
  "id": "pec-fly",
  "nombre": "Pec fly",
  "marca": "Precor",
  "seccion": "Pecho",
  "tipo": "maquina",
  "foto": "fotos/pec-fly.webp",
  "modelo3d": "",
  "ejercicio": "Aperturas de pecho sentado",
  "musculos": "Pectorales y hombro frontal",
  "caracteristicas": [
   "Aísla el pecho sin cargar los tríceps",
   "Movimiento guiado y estable",
   "Complemento ideal del press de pecho"
  ]
 },
 {
  "id": "crossover",
  "nombre": "Crossover",
  "marca": "Precor",
  "seccion": "Pecho",
  "tipo": "maquina",
  "foto": "fotos/crossover.webp",
  "modelo3d": "",
  "ejercicio": "Ejercicios con poleas (aperturas, jalones, remos y más)",
  "musculos": "Pecho, espalda, hombros, brazos y core",
  "caracteristicas": [
   "Una sola máquina para muchos ejercicios",
   "Poleas ajustables en altura",
   "Ideal para gimnasios con poco espacio"
  ]
 },
 {
  "id": "press-inclinado",
  "buscar": "incline press",
  "nombre": "Press inclinado",
  "marca": "Hammer Strength",
  "seccion": "Pecho",
  "tipo": "maquina",
  "foto": "fotos/incline-press-hammer.webp",
  "modelo3d": "",
  "ejercicio": "Press de pecho inclinado",
  "musculos": "Pecho superior, hombros y tríceps",
  "caracteristicas": [
   "Brazos independientes: cada lado trabaja por separado",
   "Recorrido natural del movimiento",
   "Línea de uso comercial"
  ]
 },
 {
  "id": "jalon-al-pecho",
  "buscar": "lat pulldown",
  "nombre": "Jalón al pecho",
  "marca": "Life Fitness",
  "seccion": "Espalda",
  "tipo": "maquina",
  "foto": "fotos/lat-pulldown.webp",
  "modelo3d": "",
  "ejercicio": "Jalón al pecho sentado",
  "musculos": "Dorsales, espalda media y bíceps",
  "caracteristicas": [
   "Soporte para piernas que da estabilidad",
   "Movimiento guiado",
   "Base para entrenar espalda"
  ]
 },
 {
  "id": "dominadas-y-fondos-asistidos",
  "nombre": "Dominadas y fondos asistidos",
  "marca": "",
  "seccion": "Espalda",
  "tipo": "maquina",
  "foto": "fotos/dip-chin-asistida.webp",
  "modelo3d": "",
  "ejercicio": "Dominadas y fondos con asistencia",
  "musculos": "Espalda, bíceps, pecho y tríceps",
  "caracteristicas": [
   "La asistencia permite hacer dominadas y fondos aunque aún no se puedan con el propio peso",
   "Dos ejercicios en una máquina",
   "Ideal para todos los niveles"
  ]
 },
 {
  "id": "press-de-hombro-hoist",
  "buscar": "shoulder press",
  "nombre": "Press de hombro",
  "marca": "Hoist",
  "seccion": "Hombro",
  "tipo": "maquina",
  "foto": "fotos/press-hombro.webp",
  "modelo3d": "",
  "ejercicio": "Press de hombro sentado",
  "musculos": "Hombros y tríceps",
  "caracteristicas": [
   "Movimiento guiado y seguro",
   "Asiento ajustable",
   "Respaldo firme para la espalda"
  ]
 },
 {
  "id": "press-de-hombro-hammer-strength",
  "nombre": "Press de hombro",
  "marca": "Hammer Strength",
  "seccion": "Hombro",
  "tipo": "maquina",
  "foto": "fotos/shoulder-press-hammer.webp",
  "modelo3d": "",
  "ejercicio": "Press de hombro sentado",
  "musculos": "Hombros y tríceps",
  "caracteristicas": [
   "Brazos independientes: cada lado trabaja por separado",
   "Recorrido natural del movimiento",
   "Línea de uso comercial"
  ]
 },
 {
  "id": "curl-de-biceps",
  "buscar": "biceps curl",
  "nombre": "Curl de bíceps",
  "marca": "",
  "seccion": "Brazo",
  "tipo": "maquina",
  "foto": "fotos/curl-biceps-asistido.webp",
  "modelo3d": "",
  "ejercicio": "Curl de bíceps sentado",
  "musculos": "Bíceps",
  "caracteristicas": [
   "Apoyo para brazos que aísla el bíceps",
   "Movimiento guiado",
   "Postura cómoda y estable"
  ]
 },
 {
  "id": "curl-de-biceps-unilateral",
  "nombre": "Curl de bíceps unilateral",
  "marca": "Hammer Strength",
  "seccion": "Brazo",
  "tipo": "maquina",
  "foto": "fotos/biceps-curl-hammer-unilateral.webp",
  "modelo3d": "",
  "ejercicio": "Curl de bíceps, un brazo a la vez o los dos",
  "musculos": "Bíceps",
  "caracteristicas": [
   "Brazos independientes",
   "Corrige diferencias de fuerza entre brazos",
   "Línea de uso comercial"
  ]
 },
 {
  "id": "extension-de-triceps-unilateral",
  "buscar": "triceps extension",
  "nombre": "Extensión de tríceps unilateral",
  "marca": "Hammer Strength",
  "seccion": "Brazo",
  "tipo": "maquina",
  "foto": "fotos/triceps-extension-unilateral-hammer.webp",
  "modelo3d": "",
  "ejercicio": "Extensión de tríceps, un brazo a la vez o los dos",
  "musculos": "Tríceps",
  "caracteristicas": [
   "Brazos independientes",
   "Apoyo para brazos que aísla el tríceps",
   "Línea de uso comercial"
  ]
 },
 {
  "id": "hip-glute",
  "nombre": "Hip & glute",
  "marca": "Life Fitness",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/hip-glute.webp",
  "modelo3d": "",
  "ejercicio": "Extensión de cadera de pie",
  "musculos": "Glúteos e isquiotibiales",
  "caracteristicas": [
   "Trabaja el glúteo de forma aislada",
   "Movimiento guiado",
   "Muy solicitada en gimnasios"
  ]
 },
 {
  "id": "prensa-pendulo",
  "nombre": "Prensa péndulo",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-press-pendulo.webp",
  "modelo3d": "",
  "ejercicio": "Sentadilla en péndulo",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": [
   "Recorrido en arco que protege la espalda baja",
   "Permite trabajar pesado de forma segura",
   "Ideal para pierna completa"
  ]
 },
 {
  "id": "prensa-hack",
  "buscar": "hack squat, hack slide",
  "nombre": "Prensa hack",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/hack-slide-prensa-hack.webp",
  "modelo3d": "",
  "ejercicio": "Sentadilla hack",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": [
   "Respaldo y hombreras que estabilizan la espalda",
   "Movimiento guiado",
   "Ideal para enfocar cuádriceps"
  ]
 },
 {
  "id": "pantorrilla-sentado",
  "buscar": "calf, costurera",
  "nombre": "Pantorrilla sentado",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/pantorrilla-calf-costurera.webp",
  "modelo3d": "",
  "ejercicio": "Elevación de talones sentado",
  "musculos": "Pantorrillas",
  "caracteristicas": [
   "Aísla la pantorrilla",
   "Postura sentada y estable",
   "Complemento para la rutina de pierna"
  ]
 },
 {
  "id": "sentadilla-perfecta",
  "nombre": "Sentadilla perfecta",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/sentadilla-perfecta.webp",
  "modelo3d": "",
  "ejercicio": "Sentadilla guiada",
  "musculos": "Cuádriceps y glúteos",
  "caracteristicas": [
   "Respaldo que acompaña el movimiento y cuida la espalda",
   "Ideal para aprender la técnica de sentadilla",
   "Para todos los niveles"
  ]
 },
 {
  "id": "patada-de-gluteo",
  "buscar": "glute",
  "nombre": "Patada de glúteo",
  "marca": "Life Fitness",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/extension-gluteo-recta.webp",
  "modelo3d": "",
  "ejercicio": "Patada de glúteo",
  "musculos": "Glúteos e isquiotibiales",
  "caracteristicas": [
   "Trabaja cada pierna por separado",
   "Movimiento guiado",
   "Apoyo para pecho y brazos"
  ]
 },
 {
  "id": "extension-de-pierna",
  "buscar": "leg extension",
  "nombre": "Extensión de pierna",
  "marca": "Hoist",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-extension.webp",
  "modelo3d": "",
  "ejercicio": "Extensión de rodilla sentado",
  "musculos": "Cuádriceps",
  "caracteristicas": [
   "Aísla el cuádriceps",
   "Rodillo y asiento ajustables",
   "Movimiento guiado"
  ]
 },
 {
  "id": "prensa-de-pierna",
  "buscar": "leg press",
  "nombre": "Prensa de pierna",
  "marca": "Hoist",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-press.webp",
  "modelo3d": "",
  "ejercicio": "Prensa de pierna sentado",
  "musculos": "Cuádriceps, glúteos e isquiotibiales",
  "caracteristicas": [
   "Trabaja pierna completa sin cargar la espalda",
   "Asiento ajustable",
   "Movimiento guiado"
  ]
 },
 {
  "id": "leg-curl",
  "nombre": "Leg Curl",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "",
  "modelo3d": "",
  "ejercicio": "Curl femoral",
  "musculos": "Isquiotibiales",
  "caracteristicas": [
   "Aísla la parte trasera de la pierna",
   "Movimiento controlado",
   "Complemento de la extensión de pierna"
  ]
 },
 {
  "id": "hiperextension-ghd",
  "nombre": "Hiperextensión GHD",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/hiperextension-ghd.webp",
  "modelo3d": "",
  "ejercicio": "Hiperextensiones y abdominales en GHD",
  "musculos": "Espalda baja, glúteos e isquiotibiales",
  "caracteristicas": [
   "Rodillos ajustables para pies",
   "Sirve para varios ejercicios de core",
   "Estructura firme"
  ]
 },
 {
  "id": "roc-it-abs",
  "nombre": "ROC-IT Abs",
  "marca": "Hoist",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/roc-abs.webp",
  "modelo3d": "",
  "ejercicio": "Abdominal sentado",
  "musculos": "Abdomen y core",
  "caracteristicas": [
   "Movimiento guiado que cuida el cuello",
   "Trabajo abdominal controlado",
   "Ideal para todos los niveles"
  ]
 },
 {
  "id": "rotary-torso",
  "nombre": "Rotary torso",
  "marca": "Precor",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/rotary-torso.webp",
  "modelo3d": "",
  "ejercicio": "Rotación de tronco sentado",
  "musculos": "Oblicuos y abdomen",
  "caracteristicas": [
   "Trabaja la cintura de forma controlada",
   "Movimiento guiado",
   "Complemento para el core"
  ]
 },
 {
  "id": "abscoaster",
  "nombre": "AbsCoaster",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/abscoaster.webp",
  "modelo3d": "",
  "ejercicio": "Abdominal en riel curvo",
  "musculos": "Abdomen",
  "caracteristicas": [
   "Trabaja el abdomen bajo",
   "Movimiento guiado en riel",
   "Muy dinámica y fácil de usar"
  ]
 },
 {
  "id": "banco-de-abdominales",
  "buscar": "ab crunch",
  "nombre": "Banco de abdominales",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/ab-crunch-bench.webp",
  "modelo3d": "",
  "ejercicio": "Abdominales en banco",
  "musculos": "Abdomen",
  "caracteristicas": [
   "Rodillos para sujetar los pies",
   "Postura estable",
   "Ejercicio básico de core"
  ]
 },
 {
  "id": "elevacion-de-rodillas",
  "buscar": "vertical knee raise, captain chair",
  "nombre": "Elevación de rodillas",
  "marca": "Precor",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/vertical-knee-raise.webp",
  "modelo3d": "",
  "ejercicio": "Elevación de rodillas y fondos",
  "musculos": "Abdomen, pecho y tríceps",
  "caracteristicas": [
   "Respaldo y apoyabrazos acolchados",
   "Dos ejercicios en una estación",
   "Ejercicio con el propio peso"
  ]
 },
 {
  "id": "caminadora",
  "buscar": "treadmill, banda",
  "nombre": "Caminadora",
  "marca": "",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/caminadora.webp",
  "modelo3d": "",
  "ejercicio": "Caminar, trotar o correr",
  "musculos": "Piernas y sistema cardiovascular",
  "caracteristicas": [
   "Control de velocidad e inclinación",
   "Ideal para calentar o hacer cardio",
   "Uso para todos los niveles"
  ]
 },
 {
  "id": "eliptica",
  "buscar": "elliptical",
  "nombre": "Elíptica",
  "marca": "",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/eliptica.webp",
  "modelo3d": "",
  "ejercicio": "Cardio en elíptica",
  "musculos": "Todo el cuerpo",
  "caracteristicas": [
   "Bajo impacto en rodillas y articulaciones",
   "Trabaja brazos y piernas al mismo tiempo",
   "Uso para todos los niveles"
  ]
 },
 {
  "id": "escalera-stairmaster",
  "buscar": "stairmaster, escaladora",
  "nombre": "Escalera StairMaster",
  "marca": "",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/escalera-stairmaster.webp",
  "modelo3d": "",
  "ejercicio": "Subir escalones",
  "musculos": "Piernas, glúteos y sistema cardiovascular",
  "caracteristicas": [
   "Cardio de alta intensidad",
   "Escalones que giran sin fin",
   "Muy solicitada en gimnasios"
  ]
 },
 {
  "id": "juego-de-mancuernas-con-rack",
  "buscar": "dumbbells, pesas",
  "nombre": "Juego de mancuernas con rack",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/mancuernas-rosas-rack.webp",
  "modelo3d": "",
  "uso": "Entrenar cualquier músculo con peso libre",
  "seUsaCon": "Bancas o de pie",
  "caracteristicas": [
   "Incluye su rack para tenerlas ordenadas",
   "Variedad de pesos en un solo lugar",
   "Básico en cualquier gimnasio"
  ]
 },
 {
  "id": "discos",
  "buscar": "plates, discos, pesas",
  "nombre": "Discos olímpicos",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/discos.webp",
  "modelo3d": "",
  "uso": "Dar peso a barras y máquinas de carga con discos",
  "seUsaCon": "Barras olímpicas, racks y máquinas de discos",
  "caracteristicas": [
   "Recubiertos de hule",
   "Agarraderas para tomarlos fácil",
   "Para entrenamiento de fuerza"
  ]
 },
 {
  "id": "banca-ajustable",
  "buscar": "adjustable bench",
  "nombre": "Banca ajustable",
  "marca": "Cybex",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/banca-posiciones.webp",
  "modelo3d": "",
  "uso": "Ejercicios con mancuernas en distintos ángulos",
  "seUsaCon": "Mancuernas",
  "caracteristicas": [
   "Respaldo con varias posiciones (plana, inclinada)",
   "Estructura firme",
   "Línea de uso comercial"
  ]
 },
 {
  "id": "banca-con-respaldo-vertical",
  "nombre": "Banca con respaldo vertical",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/banca-utilitaria.webp",
  "modelo3d": "",
  "uso": "Ejercicios sentado con la espalda recta",
  "seUsaCon": "Mancuernas",
  "caracteristicas": [
   "Respaldo vertical que protege la espalda",
   "Ideal para press de hombro",
   "Base estable"
  ]
 },
 {
  "id": "banca-plana-olimpica",
  "nombre": "Banca plana olímpica",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/banca-plana-barra.webp",
  "modelo3d": "",
  "uso": "Press de banca plano",
  "seUsaCon": "Barra olímpica y discos",
  "caracteristicas": [
   "Soportes para la barra",
   "Estructura firme",
   "Básica para entrenar pecho"
  ]
 },
 {
  "id": "banca-inclinada-olimpica",
  "nombre": "Banca inclinada olímpica",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/banca-inclinada.webp",
  "modelo3d": "",
  "uso": "Press de banca inclinado",
  "seUsaCon": "Barra olímpica y discos",
  "caracteristicas": [
   "Soportes para la barra",
   "Ángulo inclinado para pecho superior",
   "Estructura firme"
  ]
 },
 {
  "id": "rack-para-sentadilla",
  "buscar": "squat rack",
  "nombre": "Rack para sentadilla",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/rack-sentadilla-libre.webp",
  "modelo3d": "",
  "uso": "Sentadillas y ejercicios con barra de forma segura",
  "seUsaCon": "Barra olímpica y discos",
  "caracteristicas": [
   "Ganchos en varias alturas",
   "Postes para guardar discos",
   "Estructura firme"
  ]
 },
 {
  "id": "rack-de-barras-fijas",
  "nombre": "Rack de barras fijas",
  "marca": "Hoist",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/rack-barras-fijas.webp",
  "modelo3d": "",
  "uso": "Guardar barras con peso fijo",
  "seUsaCon": "Barras de peso fijo",
  "caracteristicas": [
   "Mantiene el área ordenada y segura",
   "Las barras quedan a la mano",
   "Ocupa poco espacio"
  ]
 },
 {
  "id": "rack-de-discos",
  "nombre": "Rack de discos",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/rack-discos.webp",
  "modelo3d": "",
  "uso": "Guardar discos olímpicos",
  "seUsaCon": "Discos olímpicos",
  "caracteristicas": [
   "Mantiene el área ordenada y segura",
   "Los discos quedan a la mano",
   "Ocupa poco espacio"
  ]
 }
,
{
 "id": "pantorrilla-de-pie",
 "nombre": "Pantorrilla de pie",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/pantorrilla-de-pie.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "curl-femoral-hincado",
 "nombre": "Curl femoral hincado",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/curl-femoral-hincado.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "aductor",
 "nombre": "Aductor",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/aductor.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "curl-femoral-sentado",
 "nombre": "Curl femoral sentado",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/curl-femoral-sentado.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "curl-femoral-acostado",
 "nombre": "Curl femoral acostado",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/curl-femoral-acostado.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "prensa-45",
 "nombre": "Prensa 45°",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "foto": "fotos/prensa-45.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "multiestacion-de-poleas",
 "nombre": "Multiestación de poleas",
 "marca": "",
 "seccion": "Espalda",
 "tipo": "maquina",
 "foto": "fotos/multiestacion-de-poleas.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "elevacion-lateral",
 "nombre": "Elevación lateral",
 "marca": "",
 "seccion": "Hombro",
 "tipo": "maquina",
 "foto": "fotos/elevacion-lateral.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "smith",
 "nombre": "Smith",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "accesorio",
 "foto": "fotos/smith.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "bicicleta-reclinada",
 "nombre": "Bicicleta reclinada",
 "marca": "",
 "seccion": "Cardio",
 "tipo": "maquina",
 "foto": "fotos/bicicleta-reclinada.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "bicicleta-estatica",
 "nombre": "Bicicleta estática",
 "marca": "",
 "seccion": "Cardio",
 "tipo": "maquina",
 "foto": "fotos/bicicleta-estatica.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "abdominal-sentado",
 "nombre": "Abdominal sentado",
 "marca": "",
 "seccion": "Abdomen y espalda baja",
 "tipo": "maquina",
 "foto": "fotos/abdominal-sentado.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
},
{
 "id": "hiperextension-romana",
 "nombre": "Hiperextensión romana",
 "marca": "",
 "seccion": "Abdomen y espalda baja",
 "tipo": "maquina",
 "foto": "fotos/hiperextension-romana.webp",
 "modelo3d": "",
 "pendiente": true,
 "ejercicio": "",
 "musculos": "",
 "uso": "",
 "seUsaCon": "",
 "caracteristicas": []
}
];
