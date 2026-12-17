const Nodo = require("../src/Nodo.js")

const vacunacion = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dr.Ríos",
    costo: 85000
})

const controlPeso = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr.Gómez",
    costo: 40000
})

const limpiezaDental = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dr.Ríos",
    costo: 150000
})

vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;
limpiezaDental.siguiente = null;

const cabeza = vacunacion;


let actual = cabeza
while (actual !== null){
    console.log("nodo: ", actual)
    actual = actual.siguiente
}

actual = cabeza
let costoTotal = 0
while (actual !== null){
    costoTotal += actual.dato.costo
    actual = actual.siguiente
}
console.log("Costo total: ", costoTotal)