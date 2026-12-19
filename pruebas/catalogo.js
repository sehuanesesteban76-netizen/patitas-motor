const {
    catalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

// Estos console son para buscar un servicio cercano a la raíz, uno profundo y uno inexistente.
console.log("Búsqueda cercana:", buscarServicio(catalogo, "Consulta general"));
console.log("Búsqueda profunda:", buscarServicio(catalogo, "Examen ocular"));
console.log("Búsqueda inexistente:", buscarServicio(catalogo, "Peluquería"));

// para revisar las rutas de esos servicios.
console.log("Ruta cercana:", rutaDeServicio(catalogo, "Consulta general"));
console.log("Ruta profunda:", rutaDeServicio(catalogo, "Examen ocular"));
console.log("Ruta inexistente:", rutaDeServicio(catalogo, "Peluquería"));

// para probar el paquete de Cirugias.
const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

console.log("Paquete de Cirugías:", precioPaquete(cirugias));

// para buscar todos los servicios entre $80.000 y $150.000.
const serviciosDelRango = serviciosEnRango(catalogo, 80000, 150000);

console.log("Servicios en el rango:", serviciosDelRango);