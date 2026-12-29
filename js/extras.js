// Productos de cada extra. Funcionan igual que las máquinas de Blue Edition Pro.
// Mientras "productos" esté vacío, el apartado se ve como antes (sin catálogo).
// portada: foto grande de la tarjeta en el inicio (fondo blanco). Si está vacía, se queda el dibujo azul.
// Cada producto lleva: id, nombre, marca, foto, uso y caracteristicas. Lo que no se sepa se deja vacío.
// Ejemplo:
// {"id":"audio-bocina-1","nombre":"Bocina de pared","marca":"","foto":"fotos/extras/bocina-1.webp","uso":"","caracteristicas":[]}
const EXTRAS_CATALOGO={
 "audio":{"paquete":"Paquete de audio","portada":"","productos":[]},
 "camaras":{"paquete":"Paquete de cámaras y video","portada":"","productos":[]},
 "acceso":{"paquete":"Paquete de control de acceso","portada":"","productos":[]}
};
