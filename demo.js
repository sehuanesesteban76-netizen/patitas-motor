const moduloCatalogo = require("./src/dominio/catalogo");
const datosSimulacion = require("./src/simulacion");

const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = moduloCatalogo;

// 1. Catálogo de servicios con su jerarquía.
console.log("\n1. Catálogo de servicios");
listarCatalogo(catalogo);

// 2. Simulación de la mañana con urgencias.
console.log("\n2. Simulación de la mañana");

for (const resultado of datosSimulacion.resultados) {
    console.log(
        `${resultado.mascota} (${resultado.tipo}) | ` +
        `Llegó: ${resultado.horaLlegada} | ` +
        `Inicio: ${resultado.horaInicio} | ` +
        `Espera: ${resultado.tiempoEspera} minutos`
    );
}

console.log("\nValidación de sala vacía:");
datosSimulacion.recepcion.llamarSiguiente();

// 3. Corrección con deshacer y rehacer.
console.log("\n3. Corrección con deshacer y rehacer");

for (const mensaje of datosSimulacion.mensajesCorreccion) {
    console.log(mensaje);
}

// 4. Historiales finales.
console.log("\n4. Historiales finales");

for (const [mascota, historial] of datosSimulacion.registroClinico.historiales) {
    console.log(`Historial de ${mascota}:`);

    historial.recorrer((atencion) => {
        console.log(
            `  ${atencion.horaLlegada} | ` +
            `Inicio: ${atencion.horaInicio} | ` +
            `${atencion.tipo} | ${atencion.motivo} | ` +
            `Espera: ${atencion.tiempoEspera} minutos`
        );
    });
}

// 5. Búsqueda de servicio, ruta y precio de paquete.
console.log("\n5. Búsqueda de servicio y precio de paquete");

const nombreServicio = "Gata";
const servicio = buscarServicio(catalogo, nombreServicio);
const ruta = rutaDeServicio(catalogo, nombreServicio);

console.log("Servicio encontrado:", servicio);
console.log("Ruta:", ruta.join(" > "));

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

console.log("Precio del paquete de Cirugías:", precioPaquete(cirugias));