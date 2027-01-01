const SECCIONES=["Pecho", "Espalda", "Hombro", "Brazo", "Pierna y glúteo", "Abdomen y espalda baja", "Cardio", "Peso libre", "Bancas y racks", "Control de acceso", "Audio y sonido"];
const MAQUINAS=[
 {
  "id": "press-de-pecho",
  "buscar": "chest press, press de pecho",
  "nombre": "Chest Press",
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
  "buscar": "pec fly",
  "nombre": "Pec Fly",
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
  "buscar": "crossover",
  "nombre": "Cable Crossover",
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
  "buscar": "incline press, press inclinado",
  "nombre": "Incline Press",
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
  "buscar": "lat pulldown, jalon al pecho",
  "nombre": "Lat Pulldown",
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
  "buscar": "dominadas y fondos asistidos",
  "nombre": "Assisted Chin / Dip",
  "marca": "Precor",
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
  "id": "mid-row",
  "buscar": "mid row, remo",
  "nombre": "Mid Row",
  "marca": "Hoist",
  "seccion": "Espalda",
  "tipo": "maquina",
  "foto": "fotos/mid-row-azul.webp",
  "modelo3d": "",
  "ejercicio": "Remo sentado",
  "musculos": "Espalda media, dorsales y bíceps",
  "caracteristicas": [
   "Movimiento guiado",
   "Agarres cómodos para el remo",
   "Trabaja la espalda de forma controlada"
  ]
 },
 {
  "id": "pulldown",
  "buscar": "pulldown, lat pulldown, jalon al pecho",
  "nombre": "Pulldown",
  "marca": "Precor",
  "seccion": "Espalda",
  "tipo": "maquina",
  "foto": "fotos/pulldown.webp",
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
  "id": "press-de-hombro-hoist",
  "buscar": "shoulder press, press de hombro",
  "nombre": "Shoulder Press",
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
  "buscar": "press de hombro",
  "nombre": "Shoulder Press",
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
  "buscar": "biceps curl, curl de biceps asistido",
  "nombre": "Biceps Curl",
  "marca": "",
  "seccion": "Brazo",
  "tipo": "maquina",
  "foto": "fotos/curl-biceps-asistido-nueva.webp",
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
  "buscar": "curl de biceps unilateral",
  "nombre": "Unilateral Biceps Curl",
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
  "buscar": "triceps extension, extension de triceps unilateral",
  "nombre": "Unilateral Triceps Extension",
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
  "buscar": "hip & glute, gluteo",
  "nombre": "Hip & Glute",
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
  "buscar": "prensa pendulo",
  "nombre": "Pendulum Squat",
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
  "buscar": "hack squat, hack slide, prensa hack",
  "nombre": "Hack Squat",
  "marca": "Precor",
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
  "buscar": "calf, costurera, pantorrilla sentado",
  "nombre": "Seated Calf Raise",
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
  "buscar": "sentadilla perfecta",
  "nombre": "Perfect Squat",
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
  "buscar": "glute, patada de gluteo",
  "nombre": "Glute Kickback",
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
  "buscar": "leg extension, extension de pierna",
  "nombre": "Leg Extension",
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
  "buscar": "leg press, prensa de pierna",
  "nombre": "Leg Press",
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
  "buscar": "leg curl acostado, femoral acostado, tumbado",
  "nombre": "Lying Leg Curl",
  "marca": "Life Fitness",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-curl-acostado.webp",
  "modelo3d": "",
  "ejercicio": "Curl femoral acostado",
  "musculos": "Isquiotibiales",
  "caracteristicas": [
   "Aísla la parte trasera de la pierna",
   "Movimiento controlado",
   "Complemento de la extensión de pierna"
  ]
 },
 {
  "id": "leg-curl-femoral-hincado",
  "buscar": "leg curl hincado, femoral hincado, kneeling leg curl, leg curl o femoral hincado",
  "nombre": "Kneeling Leg Curl",
  "marca": "Atlantis",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-curl-femoral-hincado.webp",
  "modelo3d": "",
  "ejercicio": "Curl femoral hincado",
  "musculos": "Isquiotibiales y glúteos",
  "caracteristicas": [
   "Trabaja cada pierna por separado",
   "Movimiento guiado",
   "Aísla la parte trasera de la pierna"
  ]
 },
 {
  "id": "extension-cuadriceps-unilateral",
  "buscar": "leg extension unilateral, extension cuadriceps, extension de cuadriceps unilateral",
  "nombre": "Unilateral Leg Extension",
  "marca": "Hammer Strength",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/extension-cuadriceps-unilateral.webp",
  "modelo3d": "",
  "ejercicio": "Extensión de rodilla sentado, una pierna a la vez o las dos",
  "musculos": "Cuádriceps",
  "caracteristicas": [
   "Cada pierna trabaja por separado",
   "Aísla el cuádriceps",
   "Movimiento guiado"
  ]
 },
 {
  "id": "ground-base-squat-lunge",
  "buscar": "ground base, squat, lunge, ground base squat lunge",
  "nombre": "Ground Base Squat / Lunge",
  "marca": "",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/ground-base-squat-lunge.webp",
  "modelo3d": "",
  "ejercicio": "Sentadilla y desplantes con carga de discos",
  "musculos": "Cuádriceps, glúteos e isquiotibiales",
  "caracteristicas": [
   "Carga con discos",
   "Recorrido guiado",
   "Para sentadilla y desplantes"
  ]
 },
 {
  "id": "abductor-aductor-dual",
  "buscar": "abductor, aductor, hip abduction, hip adduction, abductor dual aductor dual",
  "nombre": "Abductor / Adductor",
  "marca": "Eagle",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/abductor-aductor-dual.webp",
  "modelo3d": "",
  "ejercicio": "Abducción y aducción de cadera sentado",
  "musculos": "Glúteos, abductores y aductores",
  "caracteristicas": [
   "Dos ejercicios en una máquina",
   "Movimiento guiado",
   "Trabaja la parte interna y externa de la pierna"
  ]
 },
 {
  "id": "patada-gluteo-pendular",
  "buscar": "patada gluteo, glute, patada para gluteo pendular",
  "nombre": "Pendulum Glute Kickback",
  "marca": "Atlantis",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/patada-gluteo-pendular.webp",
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
  "id": "leg-curl-femoral-sentado",
  "buscar": "seated leg curl, leg curl sentado, femoral sentado, leg curl femoral sentado",
  "nombre": "Seated Leg Curl",
  "marca": "Hammer Strength",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-curl-femoral-sentado.webp",
  "modelo3d": "",
  "ejercicio": "Curl femoral sentado",
  "musculos": "Isquiotibiales",
  "caracteristicas": [
   "Cada pierna trabaja por separado",
   "Aísla la parte trasera de la pierna",
   "Movimiento guiado"
  ]
 },
 {
  "id": "leg-press-45",
  "buscar": "leg press 45, prensa 45, leg press 45°",
  "nombre": "45° Leg Press",
  "marca": "Precor",
  "seccion": "Pierna y glúteo",
  "tipo": "maquina",
  "foto": "fotos/leg-press-45-grados.webp",
  "modelo3d": "",
  "ejercicio": "Prensa de pierna a 45° con carga de discos",
  "musculos": "Cuádriceps, glúteos e isquiotibiales",
  "caracteristicas": [
   "Carga con discos",
   "Plataforma amplia para los pies",
   "Trabaja pierna completa"
  ]
 },
 {
  "id": "smith-machine",
  "buscar": "smith machine, smith, maquina smith",
  "nombre": "Smith Machine",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "maquina",
  "foto": "fotos/smith-machine.webp",
  "modelo3d": "",
  "ejercicio": "Sentadilla y press guiados",
  "musculos": "Pierna, glúteo, pecho y hombro",
  "caracteristicas": [
   "Movimiento guiado y seguro",
   "Trabaja con discos",
   "Para entrenar con control"
  ]
 },
 {
  "id": "hiperextension-ghd",
  "buscar": "hiperextension ghd",
  "nombre": "GHD",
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
  "buscar": "roc-it abs",
  "nombre": "ROC-ABS",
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
  "buscar": "rotary torso",
  "nombre": "Rotary Torso",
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
  "buscar": "abscoaster",
  "nombre": "Ab Coaster",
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
  "buscar": "ab crunch, banco de abdominales",
  "nombre": "Ab Crunch Bench",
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
  "buscar": "vertical knee raise, captain chair, elevacion de rodillas",
  "nombre": "Vertical Knee Raise",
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
  "id": "hiperextension-banca",
  "buscar": "hyperextension bench, hiperextension, banco de hiperextension",
  "nombre": "Hyperextension Bench",
  "marca": "",
  "seccion": "Abdomen y espalda baja",
  "tipo": "maquina",
  "foto": "fotos/hiperextension-banca.webp",
  "modelo3d": "",
  "ejercicio": "Hiperextensión de espalda baja y glúteo",
  "musculos": "Espalda baja, glúteo y femorales",
  "caracteristicas": [
   "Fortalece la espalda baja",
   "Trabaja glúteo y femorales",
   "Movimiento controlado"
  ]
 },
 {
  "id": "caminadora",
  "buscar": "treadmill, banda, caminadora",
  "nombre": "Treadmill",
  "marca": "Precor",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/caminadora-2.webp",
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
  "buscar": "elliptical, eliptica",
  "nombre": "Elliptical",
  "marca": "Precor",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/eliptica-precor.webp",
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
  "buscar": "stairmaster, escaladora, escalera stairmaster",
  "nombre": "Stair Climber",
  "marca": "StairMaster",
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
  "id": "eliptica-2",
  "buscar": "elliptical dual, dual, elliptical, eliptica dual, eliptica",
  "nombre": "Elliptical Dual",
  "marca": "Precor",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/eliptica-2.webp",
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
  "id": "eliptica-amt",
  "buscar": "amt elliptical, eliptica amt, eliptica",
  "nombre": "AMT Elliptical",
  "marca": "Precor",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/eliptica-amt.webp",
  "modelo3d": "",
  "ejercicio": "Cardio en elíptica",
  "musculos": "Todo el cuerpo",
  "caracteristicas": [
   "Movimiento natural y fluido",
   "Bajo impacto en articulaciones",
   "Trabaja brazos y piernas al mismo tiempo"
  ]
 },
 {
  "id": "eliptica-amt-2",
  "buscar": "adaptive motion trainer, amt, elliptical, eliptica amt, eliptica",
  "nombre": "Adaptive Motion Trainer",
  "marca": "Precor",
  "seccion": "Cardio",
  "tipo": "maquina",
  "foto": "fotos/eliptica-amt-2.webp",
  "modelo3d": "",
  "ejercicio": "Cardio en elíptica",
  "musculos": "Todo el cuerpo",
  "caracteristicas": [
   "Movimiento natural y fluido",
   "Bajo impacto en articulaciones",
   "Trabaja brazos y piernas al mismo tiempo"
  ]
 },
 {
  "id": "juego-de-mancuernas-con-rack",
  "buscar": "dumbbells, pesas, juego de mancuernas con rack",
  "nombre": "Dumbbell Set with Rack",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/mancuernas-negras-rack.webp",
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
  "buscar": "plates, discos, pesas, discos olimpicos",
  "nombre": "Olympic Plates",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/disco-35.webp",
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
  "id": "mancuerna-umax",
  "buscar": "umax dumbbell, mancuerna umax, mancuerna",
  "nombre": "UMAX Dumbbell",
  "marca": "UMAX",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/mancuerna-umax.webp",
  "modelo3d": "",
  "uso": "Entrenar cualquier músculo con peso libre",
  "seUsaCon": "Bancas o de pie",
  "caracteristicas": [
   "Peso libre para entrenar a tu ritmo",
   "Básico en cualquier gimnasio",
   "Para fuerza y músculo"
  ]
 },
 {
  "id": "mancuerna",
  "buscar": "dumbbell, mancuerna",
  "nombre": "Dumbbell",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/mancuerna.webp",
  "modelo3d": "",
  "uso": "Entrenar cualquier músculo con peso libre",
  "seUsaCon": "Bancas o de pie",
  "caracteristicas": [
   "Peso libre para entrenar a tu ritmo",
   "Básico en cualquier gimnasio",
   "Para fuerza y músculo"
  ]
 },
 {
  "id": "barra-z",
  "buscar": "ez curl bar, barra z, barra curl",
  "nombre": "EZ Curl Bar",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/barra-z.webp",
  "modelo3d": "",
  "uso": "Curl de bíceps y tríceps con peso libre",
  "seUsaCon": "Discos y banca",
  "caracteristicas": [
   "Agarre cómodo para muñecas",
   "Ideal para brazo",
   "Peso libre clásico"
  ]
 },
 {
  "id": "barra-fija",
  "buscar": "fixed barbell, barra fija, barra con peso fijo",
  "nombre": "Fixed Barbell",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/barra-fija.webp",
  "modelo3d": "",
  "uso": "Entrenar con barra de peso fijo",
  "seUsaCon": "Rack de barras fijas",
  "caracteristicas": [
   "Lista para usar",
   "Peso fijo en la barra",
   "Para fuerza y músculo"
  ]
 },
 {
  "id": "barra-olimpica",
  "buscar": "olympic bar, barra olimpica, barra",
  "nombre": "Olympic Bar",
  "marca": "",
  "seccion": "Peso libre",
  "tipo": "accesorio",
  "foto": "fotos/barra-olimpica.webp",
  "modelo3d": "",
  "uso": "Sentadilla, press y peso muerto con discos",
  "seUsaCon": "Discos olímpicos y racks",
  "caracteristicas": [
   "Barra para peso libre",
   "Se carga con discos",
   "Básico en cualquier gimnasio"
  ]
 },
 {
  "id": "banca-ajustable",
  "buscar": "adjustable bench, banca ajustable",
  "nombre": "Adjustable Bench",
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
  "buscar": "banca con respaldo vertical",
  "nombre": "Utility Bench",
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
  "buscar": "banca plana olimpica",
  "nombre": "Olympic Flat Bench",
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
  "buscar": "banca inclinada olimpica",
  "nombre": "Olympic Incline Bench",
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
  "buscar": "squat rack, rack para sentadilla",
  "nombre": "Squat Rack",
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
  "buscar": "rack de barras fijas",
  "nombre": "Fixed Barbell Rack",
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
  "buscar": "rack de discos",
  "nombre": "Plate Rack",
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
 },
 {
  "id": "banca-declinada",
  "buscar": "decline bench, banca declinada, banca",
  "nombre": "Decline Bench",
  "marca": "",
  "seccion": "Bancas y racks",
  "tipo": "accesorio",
  "foto": "fotos/banca-declinada.webp",
  "modelo3d": "",
  "uso": "Press declinado y abdominales",
  "seUsaCon": "Barra olímpica y discos",
  "caracteristicas": [
   "Posición declinada",
   "Para pecho bajo y abdomen",
   "Equipo de peso libre"
  ]
 },
{
 "id": "black-pec-fly",
 "buscar": "pec fly, aperturas de pecho",
 "nombre": "Pec Fly",
 "marca": "",
 "seccion": "Pecho",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-pec-fly.webp",
 "modelo3d": "",
 "ejercicio": "Aperturas de pecho sentado",
 "musculos": "Pectorales y hombro frontal",
 "caracteristicas": []
},
{
 "id": "black-press-plano",
 "buscar": "press plano, banca plana con barra, bench press",
 "nombre": "Olympic Flat Bench",
 "marca": "",
 "seccion": "Pecho",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-press-plano.webp",
 "modelo3d": "",
 "ejercicio": "Press de pecho plano con barra",
 "musculos": "Pectorales, hombros y tríceps",
 "caracteristicas": []
},
{
 "id": "black-press-inclinado",
 "buscar": "press inclinado, banca inclinada con barra",
 "nombre": "Olympic Incline Bench",
 "marca": "",
 "seccion": "Pecho",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-press-inclinado.webp",
 "modelo3d": "",
 "ejercicio": "Press de pecho inclinado con barra",
 "musculos": "Pecho superior, hombros y tríceps",
 "caracteristicas": []
},
{
 "id": "black-press-declinado",
 "buscar": "press declinado, banca declinada con barra",
 "nombre": "Olympic Decline Bench",
 "marca": "",
 "seccion": "Pecho",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-press-declinado.webp",
 "modelo3d": "",
 "ejercicio": "Press de pecho declinado con barra",
 "musculos": "Pecho inferior, hombros y tríceps",
 "caracteristicas": []
},
{
 "id": "black-jalon-al-pecho",
 "buscar": "lat pulldown, jalon al pecho, polea alta",
 "nombre": "Lat Pulldown",
 "marca": "",
 "seccion": "Espalda",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-jalon-al-pecho.webp",
 "modelo3d": "",
 "ejercicio": "Jalón al pecho sentado",
 "musculos": "Dorsales, espalda media y bíceps",
 "caracteristicas": []
},
{
 "id": "black-remo-t",
 "buscar": "remo t, t bar row, remo con barra",
 "nombre": "T-Bar Row",
 "marca": "",
 "seccion": "Espalda",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-remo-t.webp",
 "modelo3d": "",
 "ejercicio": "Remo T con apoyo",
 "musculos": "Espalda media, dorsales y bíceps",
 "caracteristicas": []
},
{
 "id": "black-press-hombro-barra",
 "buscar": "press de hombro con barra, press militar sentado",
 "nombre": "Shoulder Press Bench",
 "marca": "",
 "seccion": "Hombro",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-press-hombro-barra.webp",
 "modelo3d": "",
 "ejercicio": "Press de hombro sentado con barra",
 "musculos": "Hombros y tríceps",
 "caracteristicas": []
},
{
 "id": "black-curl-biceps",
 "buscar": "curl de biceps, biceps curl",
 "nombre": "Biceps Curl",
 "marca": "",
 "seccion": "Brazo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-curl-biceps.webp",
 "modelo3d": "",
 "ejercicio": "Curl de bíceps sentado",
 "musculos": "Bíceps",
 "caracteristicas": []
},
{
 "id": "black-banco-scott",
 "buscar": "banco scott, predicador, curl predicador",
 "nombre": "Preacher Curl Bench",
 "marca": "",
 "seccion": "Brazo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-banco-scott.webp",
 "modelo3d": "",
 "ejercicio": "Curl de bíceps en banco Scott",
 "musculos": "Bíceps",
 "caracteristicas": []
},
{
 "id": "black-extension-triceps",
 "buscar": "extension de triceps, triceps extension",
 "nombre": "Triceps Extension",
 "marca": "",
 "seccion": "Brazo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-extension-triceps.webp",
 "modelo3d": "",
 "ejercicio": "Extensión de tríceps sentado",
 "musculos": "Tríceps",
 "caracteristicas": []
},
{
 "id": "black-prensa-pierna",
 "buscar": "prensa de pierna, leg press",
 "nombre": "Leg Press",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-prensa-pierna.webp",
 "modelo3d": "",
 "ejercicio": "Prensa de pierna sentado",
 "musculos": "Cuádriceps, glúteos e isquiotibiales",
 "caracteristicas": []
},
{
 "id": "black-prensa-hack",
 "buscar": "prensa hack, hack squat, sentadilla hack",
 "nombre": "Hack Squat / Leg Press",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-prensa-hack.webp",
 "modelo3d": "",
 "ejercicio": "Sentadilla hack y prensa de pierna",
 "musculos": "Cuádriceps, glúteos e isquiotibiales",
 "caracteristicas": []
},
{
 "id": "black-extension-pierna",
 "buscar": "extension de pierna, leg extension, cuadriceps",
 "nombre": "Leg Extension",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-extension-pierna.webp",
 "modelo3d": "",
 "ejercicio": "Extensión de pierna sentado",
 "musculos": "Cuádriceps",
 "caracteristicas": []
},
{
 "id": "black-curl-pierna-sentado",
 "buscar": "curl de pierna sentado, femoral sentado, leg curl",
 "nombre": "Seated Leg Curl",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-curl-pierna-sentado.webp",
 "modelo3d": "",
 "ejercicio": "Curl de pierna sentado",
 "musculos": "Isquiotibiales",
 "caracteristicas": []
},
{
 "id": "black-abductor-aductor",
 "buscar": "abductor, aductor, abductores, aductores",
 "nombre": "Abductor / Adductor",
 "marca": "",
 "seccion": "Pierna y glúteo",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-abductor-aductor.webp",
 "modelo3d": "",
 "ejercicio": "Abducción y aducción de cadera",
 "musculos": "Glúteo medio y aductores",
 "caracteristicas": []
},
{
 "id": "black-smith",
 "buscar": "smith, maquina smith, multipower",
 "nombre": "Smith Machine",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-smith.webp",
 "modelo3d": "",
 "ejercicio": "Sentadilla y press en máquina Smith",
 "musculos": "Piernas, glúteos, pecho y hombros",
 "caracteristicas": []
},
{
 "id": "black-hiperextension",
 "buscar": "hiperextension, espalda baja, banco romano",
 "nombre": "Hyperextension Bench",
 "marca": "",
 "seccion": "Abdomen y espalda baja",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-hiperextension.webp",
 "modelo3d": "",
 "ejercicio": "Hiperextensión de espalda baja",
 "musculos": "Espalda baja, glúteos e isquiotibiales",
 "caracteristicas": []
},
{
 "id": "black-banco-abdomen",
 "buscar": "banco declinado abdomen, abdominales, sit up",
 "nombre": "Decline Ab Bench",
 "marca": "",
 "seccion": "Abdomen y espalda baja",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-banco-abdomen.webp",
 "modelo3d": "",
 "ejercicio": "Abdominales en banco declinado",
 "musculos": "Abdomen y flexores de cadera",
 "caracteristicas": []
},
{
 "id": "black-eliptica-precor",
 "buscar": "eliptica, elliptical, precor",
 "nombre": "Elliptical",
 "marca": "Precor",
 "seccion": "Cardio",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-eliptica-precor.webp",
 "modelo3d": "",
 "ejercicio": "Elíptica de bajo impacto",
 "musculos": "Piernas, glúteos y sistema cardiovascular",
 "caracteristicas": []
},
{
 "id": "black-bicicleta-vertical-precor",
 "buscar": "bicicleta vertical, bicicleta estatica, precor",
 "nombre": "Upright Bike",
 "marca": "Precor",
 "seccion": "Cardio",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-bicicleta-vertical-precor.webp",
 "modelo3d": "",
 "ejercicio": "Bicicleta vertical",
 "musculos": "Piernas y sistema cardiovascular",
 "caracteristicas": []
},
{
 "id": "black-bicicleta-vertical-star-trac",
 "buscar": "bicicleta vertical, bicicleta estatica, star trac",
 "nombre": "Upright Bike",
 "marca": "Star Trac",
 "seccion": "Cardio",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-bicicleta-vertical-star-trac.webp",
 "modelo3d": "",
 "ejercicio": "Bicicleta vertical",
 "musculos": "Piernas y sistema cardiovascular",
 "caracteristicas": []
},
{
 "id": "black-bicicleta-reclinada-star-trac-2",
 "buscar": "bicicleta reclinada, recumbent bike, star trac",
 "nombre": "Recumbent Bike",
 "marca": "Star Trac",
 "seccion": "Cardio",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-bicicleta-reclinada-star-trac-2.webp",
 "modelo3d": "",
 "ejercicio": "Bicicleta reclinada",
 "musculos": "Piernas y sistema cardiovascular",
 "caracteristicas": []
},
{
 "id": "black-mancuerna-hexagonal",
 "buscar": "mancuerna hexagonal, hex dumbbell, mancuernas",
 "nombre": "Hex Dumbbell",
 "marca": "",
 "seccion": "Peso libre",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-mancuerna-hexagonal.webp",
 "modelo3d": "",
 "ejercicio": "Ejercicios con mancuernas hexagonales",
 "musculos": "Todo el cuerpo",
 "caracteristicas": []
},
{
 "id": "black-mancuerna-redonda",
 "buscar": "mancuerna redonda, dumbbell, mancuernas",
 "nombre": "Round Dumbbell",
 "marca": "",
 "seccion": "Peso libre",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-mancuerna-redonda.webp",
 "modelo3d": "",
 "ejercicio": "Ejercicios con mancuernas",
 "musculos": "Todo el cuerpo",
 "caracteristicas": []
},
{
 "id": "black-kettlebell",
 "buscar": "kettlebell, pesa rusa",
 "nombre": "Kettlebell",
 "marca": "",
 "seccion": "Peso libre",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-kettlebell.webp",
 "modelo3d": "",
 "ejercicio": "Ejercicios con kettlebell",
 "musculos": "Todo el cuerpo",
 "caracteristicas": []
},
{
 "id": "black-banco-ajustable",
 "buscar": "banco ajustable, banca ajustable, adjustable bench",
 "nombre": "Adjustable Bench",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-banco-ajustable.webp",
 "modelo3d": "",
 "ejercicio": "Banco ajustable para press y remo",
 "musculos": "Pecho, espalda, hombros y brazos",
 "caracteristicas": []
},
{
 "id": "black-banco-inclinable",
 "buscar": "banco inclinable, banca inclinable, incline bench",
 "nombre": "Incline Bench",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-banco-inclinable.webp",
 "modelo3d": "",
 "ejercicio": "Banco inclinable para press y remo",
 "musculos": "Pecho, espalda, hombros y brazos",
 "caracteristicas": []
},
{
 "id": "black-banco-respaldo",
 "buscar": "banco con respaldo, banca utilitaria, utility bench",
 "nombre": "Utility Bench",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-banco-respaldo.webp",
 "modelo3d": "",
 "ejercicio": "Banco con respaldo para press de hombro",
 "musculos": "Hombros, pecho y brazos",
 "caracteristicas": []
},
{
 "id": "black-rack-sentadilla",
 "buscar": "rack de sentadilla, squat rack, rack para sentadilla",
 "nombre": "Squat Rack",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-rack-sentadilla.webp",
 "modelo3d": "",
 "ejercicio": "Sentadilla con barra en rack",
 "musculos": "Piernas, glúteos y espalda",
 "caracteristicas": []
},
{
 "id": "black-arbol-discos",
 "buscar": "arbol de discos, rack de discos, plate tree, discos olimpicos",
 "nombre": "Plate Tree",
 "marca": "",
 "seccion": "Bancas y racks",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-arbol-discos.webp",
 "modelo3d": "",
 "ejercicio": "Almacenamiento de discos olímpicos",
 "musculos": "Peso libre",
 "caracteristicas": []
},
 {
 "id": "black-caminadora",
 "buscar": "treadmill, banda, caminadora",
 "nombre": "Treadmill",
 "marca": "Precor",
 "seccion": "Cardio",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-caminadora.webp",
 "modelo3d": "",
 "ejercicio": "Caminar, trotar o correr",
 "musculos": "Piernas y sistema cardiovascular",
 "caracteristicas": []
 },
 {
 "id": "black-jaula-crossover",
 "buscar": "jaula, crossover, poleas, dominadas",
 "nombre": "Cable Crossover",
 "marca": "",
 "seccion": "Espalda",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-jaula-crossover.webp",
 "modelo3d": "",
 "ejercicio": "Cruce de poleas y dominadas",
 "musculos": "Espalda, pecho y brazo",
 "caracteristicas": []
 },
 {
 "id": "black-remo-sentado-polea",
 "buscar": "remo sentado, polea, espalda",
 "nombre": "Seated Cable Row",
 "marca": "",
 "seccion": "Espalda",
 "tipo": "maquina",
 "linea": "negra",
 "foto": "fotos/black/black-remo-sentado-polea.webp",
 "modelo3d": "",
 "ejercicio": "Remo sentado en polea",
 "musculos": "Espalda y brazo",
 "caracteristicas": []
 }

];
