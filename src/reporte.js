const RegistroClinico = require("./registroClinico")


// Arreglo de atenciones que se use para generar el reporte. 
const atenciones = [
    {
        mascota: 'Lola',
        fecha: '02/02',
        motivo: 'Vacunación anual',
        veterinario: 'Dr. Ríos',
        costo: 85000
    },
    {
        mascota: 'Lola',
        fecha: '15/03',
        motivo: 'Control de peso',
        veterinario: 'Dr. Gómez',
        costo: 40000
    },
    {
        mascota: 'Lola',
        fecha: '20/05',
        motivo: 'Limpieza dental',
        veterinario: 'Dr. Ríos',
        costo: 150000
    },
    {
        mascota: 'Toby',
        fecha: '10/01',
        motivo: 'Consulta por cojera',
        veterinario: 'Dr. Gómez',
        costo: 60000
    },
    {
        mascota: 'Toby',
        fecha: '12/01',
        motivo: 'Radiografía de pata',
        veterinario: 'Dr. Gómez',
        costo: 120000
    },
    {
        mascota: 'Toby',
        fecha: '05/04',
        motivo: 'Vacunación anual',
        veterinario: 'Dr. Ríos',
        costo: 85000
    },
    {
        mascota: 'Mía',
        fecha: '18/02',
        motivo: 'Esterilización',
        veterinario: 'Dr. Ríos',
        costo: 280000
    },
    {
        mascota: 'Mía',
        fecha: '25/02',
        motivo: 'Control posquirúrgico',
        veterinario: 'Dr. Ríos',
        costo: 0
    }
]

// Cree el registro clinico donde voy a guardar los historiales.
const registro = new RegistroClinico()

// Con este ciclo registre cada mascota y guarde sus atenciones en una lista enlazada.
for (const turno of atenciones) {
    const mascota = turno.mascota
    const atencion = {
        fecha: turno.fecha,
        motivo: turno.motivo,
        veterinario: turno.veterinario,
        costo: turno.costo
    }

    registro.registrarAtencion(mascota, atencion)
}

// Este ciclo muestra el historial, la cantidad de atenciones y el costo total de cada mascota. 

for (const [mascota, historial] of registro.historiales) {
    console.log(mascota, " su historial es: ", historial)
    console.log(mascota, " Atenciones: ", historial.tamanio)
    let costoTotal = 0
    let actual = historial.cabeza
    while (actual !== null) {
        costoTotal += actual.dato.costo
        actual = actual.siguiente
    }

    console.log(mascota, " costo total: ", costoTotal)
}

// This function I would call "lastVaccination"
function ultimaVacunacion(atencion) {
    return atencion.motivo.toLowerCase().includes("vacunación anual")
}

for (const [mascota, historial] of registro.historiales) {
    const nombreMascota = mascota
    const historialMascota = historial
    const encontrada = historialMascota.buscar(ultimaVacunacion)
    if (encontrada === null) {
        console.log(mascota, " Sin registro")
    } else {
        console.log(nombreMascota, " ", encontrada)
    }
}

console.log("\nComparación de métodos iterativos y recursivos:")

for (const [mascota, historial] of registro.historiales) {
    const tamanioIterativo = historial.obtenerTamanio()
    const tamanioRecursivo = historial.tamanioRecursivo()

    let costoIterativo = 0

    historial.recorrer((atencion) => {
        costoIterativo += atencion.costo
    })

    const costoRecursivo = historial.costoTotalRecursivo()

    const busquedaIterativa = historial.buscar(ultimaVacunacion)
    const busquedaRecursiva = historial.buscarRecursivo(ultimaVacunacion)

    console.log(`${mascota} | tamaño coincide: ${tamanioIterativo === tamanioRecursivo} | ` + `costo coincide: ${costoIterativo === costoRecursivo} | ` + `búsqueda coincide: ${busquedaIterativa === busquedaRecursiva}`)
}