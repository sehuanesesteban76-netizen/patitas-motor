const ListaEnlazada = require("../src/estructuras/listaEnlazada");

const historial = new ListaEnlazada();
const cantidadAtenciones = 100000;

// Crea y agrega 100.000 atenciones a la lista.
for (let i = 0; i < cantidadAtenciones; i++) {
    historial.agregarAlFinal({
        motivo: `Atención ${i + 1}`,
        costo: 0
    });
}

console.log("Atenciones creadas:", historial.obtenerTamanio());

// Captura el posible desbordamiento de la pila de llamadas.
try {
    const resultado = historial.tamanioRecursivo();
    console.log("Tamaño recursivo:", resultado);
} catch (error) {
    if (error instanceof RangeError) {
        console.log("La recursión excedió la capacidad de la pila de llamadas.");
        console.log(error.message);
    } else {
        throw error;
    }
}