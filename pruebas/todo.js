const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

let fallas = 0;

// Imprime OK si la condición se cumple y FALLA si no se cumple o lanza un error.
function comprobar(nombre, prueba) {
    try {
        if (prueba()) {
            console.log(`OK: ${nombre}`);
        } else {
            console.log(`FALLA: ${nombre}`);
            fallas += 1;
        }
    } catch (error) {
        console.log(`FALLA: ${nombre} — ${error.message}`);
        fallas += 1;
    }
}

// Nodo: guarda un dato y empieza sin apuntar a otro nodo.
const nodo = new Nodo("Atención de prueba");

comprobar(
    "Nodo: guarda el dato y su siguiente empieza en null",
    () => nodo.dato === "Atención de prueba" && nodo.siguiente === null
);

// Lista enlazada: caso límite, lista vacía.
const listaVacia = new ListaEnlazada();

comprobar(
    "Lista enlazada: reconoce que está vacía",
    () => listaVacia.estaVacia() && listaVacia.obtenerTamanio() === 0
);

// Lista enlazada: caso normal, agrega datos y conserva su orden.
const lista = new ListaEnlazada();
lista.agregarAlFinal({ motivo: "Vacunación" });
lista.agregarAlFinal({ motivo: "Control" });

comprobar(
    "Lista enlazada: agrega datos al final en orden",
    () => lista.aArreglo().map(atencion => atencion.motivo).join(",") === "Vacunación,Control"
);

// Cola: caso normal, primero sale el primero que entró.
const cola = new Cola();
cola.encolar("Turno 1");
cola.encolar("Turno 2");

comprobar(
    "Cola: desencola los turnos en orden FIFO",
    () => cola.desencolar() === "Turno 1" && cola.desencolar() === "Turno 2"
);

// Cola: caso límite, desencolar cuando está vacía devuelve null.
const colaVacia = new Cola();

comprobar(
    "Cola: desencolar una cola vacía devuelve null",
    () => colaVacia.desencolar() === null && colaVacia.estaVacia()
);

// Pila: caso normal, sale primero el último dato agregado.
const pila = new Pila();
pila.apilar("Acción A");
pila.apilar("Acción B");

comprobar(
    "Pila: desapila en orden LIFO",
    () => pila.desapilar() === "Acción B" && pila.desapilar() === "Acción A"
);

// Pila: caso límite, desapilar cuando está vacía devuelve null.
const pilaVacia = new Pila();

comprobar(
    "Pila: desapilar una pila vacía devuelve null",
    () => pilaVacia.desapilar() === null && pilaVacia.estaVacia()
);

// Resumen de las pruebas.
if (fallas === 0) {
    console.log("\nTodas las pruebas pasaron.");
} else {
    console.log(`\nPruebas fallidas: ${fallas}`);
    process.exitCode = 1;
}