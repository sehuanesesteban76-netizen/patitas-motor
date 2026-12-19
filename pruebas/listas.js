const ListaEnlazada = require("../src/listaEnlazada")

//--------------------------------------------------- pruebas de una lista vacía ----------------------------------------------------

//--- Agregar al inicio de la lista ---------

console.log("\n1. pruebas de una lista vacía")
console.log("\n- Prueba de agregar al inicio en una lista vacía")

const historial1 = new ListaEnlazada()

const controlPeso = {
    motivo: "control de peso",
    veterinario: "Dra. Ríos",
    costo: 40000
}

historial1.agregarAlInicio(controlPeso)

console.log("\nPrimer dato: ", historial1.cabeza.dato.motivo)
console.log("Último dato: ", historial1.cola.dato.motivo)
console.log("Es el mismo nodo: ", historial1.cabeza === historial1.cola)
console.log("Tamaño: ", historial1.obtenerTamanio())
console.log("Datos de la lista: ", historial1.aArreglo())


// //--- Agregar al final de la lista ---------

console.log("\n- Prueba de agregar al final en una lista vacía")

const historial2 = new ListaEnlazada()

const vacunacion = {
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
}

historial2.agregarAlInicio(vacunacion)

console.log("\nPrimer dato: ", historial2.cabeza.dato.motivo)
console.log("Último dato: ", historial2.cola.dato.motivo)
console.log("Es el mismo nodo: ", historial2.cabeza === historial2.cola)
console.log("Tamaño: ", historial2.obtenerTamanio())
console.log("Datos de la lista: ", historial2.aArreglo())


// //--------------------------------------------------- pruebas de una lista con un nodo ----------------------------------------------------

console.log("\n2. pruebas de una lista con un nodo")

// //--- Agregar al inicio de la lista ---------
// console.log("\n- Prueba de agregar al inicio en una lista con un nodo")

const historial3 = new ListaEnlazada
historial3.agregarAlInicio(vacunacion)
historial3.agregarAlInicio(controlPeso)

console.log("\nCabeza: ", historial3.cabeza.dato)
console.log("Cola: ", historial3.cola.dato)
console.log("Es el mismo nodo: ", historial3.cabeza === historial3.cola)
console.log("Tamaño: ", historial3.obtenerTamanio())
console.log("Datos de la lista: ", historial3.aArreglo())


// //--- Agregar al final de la lista ---------

console.log("\n- Prueba de agregar al final en una lista con un nodo")

const historial4 = new ListaEnlazada
historial4.agregarAlFinal(vacunacion)
historial4.agregarAlFinal(controlPeso)

console.log("\nCabeza: ", historial4.cabeza.dato)
console.log("Cola: ", historial4.cola.dato)
console.log("Es el mismo nodo: ", historial4.cabeza === historial4.cola)
console.log("Tamaño: ", historial4.obtenerTamanio())
console.log("Datos de la lista: ", historial4.aArreglo())


// //--------------------------------------------------- pruebas de una lista con varios nodos ----------------------------------------------------

console.log("\n3. pruebas de una lista con varios nodos")

// //--- Agregar al inicio de la lista ---------

const historial5 = new ListaEnlazada()

const limpiezaDental = {
    motivo: "Limpieza dental",
    veterinario: "Dr.Ríos",
    costo: 150000
}
historial5.agregarAlInicio(vacunacion)
historial5.agregarAlInicio(controlPeso)
historial5.agregarAlInicio(limpiezaDental)

console.log("\nCabeza: ", historial5.cabeza.dato)
console.log("Cola: ", historial5.cola.dato)
console.log("Tamaño: ", historial5.obtenerTamanio())
console.log("Datos de la lista: ", historial5.aArreglo())


// //--- Agregar al final de la lista ---------

const historial6 = new ListaEnlazada()


historial6.agregarAlFinal(vacunacion)
historial6.agregarAlFinal(controlPeso)
historial6.agregarAlFinal(limpiezaDental)

console.log("\nCabeza: ", historial6.cabeza.dato)
console.log("Cola: ", historial6.cola.dato)
console.log("Tamaño: ", historial6.obtenerTamanio())
console.log("Datos de la lista: ", historial6.aArreglo())


//-------------------------- pruebas de casos borde ------------------------------------------------

//  Prueba de lista vacía
const listaVacia = new ListaEnlazada()

const eliminado = listaVacia.eliminar((dato) => dato.motivo === "vacunación")
console.log(eliminado)
console.log(listaVacia.aArreglo())

{
    // showList
    function mostrarLista(lista) {
        console.log("Cabeza", lista.cabeza?.dato.motivo ?? null)
        console.log("Cola", lista.cola?.dato.motivo ?? null)
        console.log("Tamaño", lista.obtenerTamanio())
        console.log("Orden", lista.aArreglo().map((dato) => dato.motivo))
    }

    const vacunacion = { motivo: "vacunación" }
    const controlPesoPrueba = { motivo: "control de peso" }
    const limpiezaDental = { motivo: "limpieza dental" }

    console.log("\n1. Eliminar en una lista vacía")

    const listaVacia = new ListaEnlazada()
    console.log("Eliminado", listaVacia.eliminar((dato) => dato.motivo === "vacunación"))
    mostrarLista(listaVacia)
    // Eliminado: null | Cabeza: null | Cola: null | Tamaño: 0 | Orden: []

    console.log("\n2. Eliminar el único nodo")

    const listaNodoUnico = new ListaEnlazada()
    listaNodoUnico.agregarAlFinal(vacunacion)

    console.log("Eliminado", listaNodoUnico.eliminar((dato) => dato.motivo === "vacunación"))
    mostrarLista(listaNodoUnico)
    // Eliminado: vacunacion | Cabeza: null | Cola: null | Tamaño: 0 | Orden: []

    console.log("\n3. Eliminar la cabeza")

    const listaCabeza = new ListaEnlazada()
    listaCabeza.agregarAlFinal(vacunacion)
    listaCabeza.agregarAlFinal(controlPesoPrueba)
    listaCabeza.agregarAlFinal(limpiezaDental)

    console.log("Eliminado", listaCabeza.eliminar((dato) => dato.motivo === "vacunación"))
    mostrarLista(listaCabeza)
    // Cabeza: control de peso | Cola: limpieza dental | Tamaño: 2
    // Orden: ["control de peso", "limpieza dental"]

    console.log("\n4. Eliminar la cola")

    const listaCola = new ListaEnlazada()
    listaCola.agregarAlFinal(vacunacion)
    listaCola.agregarAlFinal(controlPesoPrueba)
    listaCola.agregarAlFinal(limpiezaDental)

    console.log("Eliminado", listaCola.eliminar((dato) => dato.motivo === "limpieza dental"))
    mostrarLista(listaCola)
    console.log("Cola.siguiente", listaCola.cola.siguiente) // null
    // Cabeza: vacunacion | Cola: control de peso | Tamaño: 2
    // Orden: ["vacunacion", "control de peso"]

    console.log("\n5. Eliminar un dato que no existe")

    const listaDatoInexistente = new ListaEnlazada()
    listaDatoInexistente.agregarAlFinal(vacunacion)
    listaDatoInexistente.agregarAlFinal(controlPesoPrueba)

    console.log("Eliminado", listaDatoInexistente.eliminar((dato) => dato.motivo === "cirugía"))
    mostrarLista(listaDatoInexistente)
    // Eliminado: null | Cabeza: vacunacion | Cola: control de peso | Tamaño: 2
    // Orden: ["vacunacion", "control de peso"]

    console.log("\n6. Insertar después de la cola")

    const listaInsercion = new ListaEnlazada()
    listaInsercion.agregarAlFinal(vacunacion)
    listaInsercion.agregarAlFinal(controlPesoPrueba)

    listaInsercion.insertarDespuesDe((dato) => dato.motivo === "control de peso", limpiezaDental)
    mostrarLista(listaInsercion)
    console.log("Cola.siguiente", listaInsercion.cola.siguiente) // null
    // Cabeza: vacunacion | Cola: limpieza dental | Tamaño: 3
    // Orden: ["vacunacion", "control de peso", "limpieza dental"]
}