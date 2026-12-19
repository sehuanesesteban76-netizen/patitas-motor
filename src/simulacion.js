const Recepcion = require("./recepcion")
const RegistroClinico = require("./registroClinico")
const Editor = require("./editor")


const turnos = [
    {
        horaLlegada: '08:00',
        mascota: 'Toby',
        tipo: 'general',
        motivo: 'Control de vacunas'
    },
    {
        horaLlegada: '08:05',
        mascota: 'Max',
        tipo: 'general',
        motivo: 'Revisión de piel'
    },
    {
        horaLlegada: '08:10',
        mascota: 'Luna',
        tipo: 'urgencia',
        motivo: 'Intoxicación'
    },
    {
        horaLlegada: '08:20',
        mascota: 'Simón',
        tipo: 'general',
        motivo: 'Corte de uñas'
    },
    {
        horaLlegada: '08:25',
        mascota: 'Kira',
        tipo: 'urgencia',
        motivo: 'Herida en pata'
    },
    {
        horaLlegada: '08:40',
        mascota: 'Nala',
        tipo: 'general',
        motivo: 'Desparasitación'
    },
    {
        horaLlegada: '09:00',
        mascota: 'Rocky',
        tipo: 'urgencia',
        motivo: 'Dificultad para respirar'
    }
]

// Con esta funcion convierto las horas que me dan en minutos 
function horaAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number)
    return horas * 60 + minutos
}

// Con esta funcion convierto nuevamente esos minutos en  horas
function minutosAHora(minutos) {
    const horas = Math.floor(minutos / 60)
    const minutosRestantes = minutos % 60

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`
}

const recepcion = new Recepcion()
const registroClinico = new RegistroClinico()
const editor = new Editor(registroClinico)

let reloj = horaAMinutos(turnos[0].horaLlegada)
const duracionAtencion = 20
let indice = 0
const resultados = []


while (indice < turnos.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {

    while (indice < turnos.length && horaAMinutos(turnos[indice].horaLlegada) <= reloj) {
        recepcion.registrarLlegada(turnos[indice])
        indice += 1
    }

    if (recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia() && indice < turnos.length) {
        reloj = horaAMinutos(turnos[indice].horaLlegada)
    }

    const turnoActual = recepcion.llamarSiguiente()

    if (turnoActual !== null) {
        const horaLlegada = horaAMinutos(turnoActual.horaLlegada)
        const horaInicio = reloj
        const tiempoEspera = horaInicio - horaLlegada

        resultados.push({
            mascota: turnoActual.mascota,
            tipo: turnoActual.tipo,
            horaLlegada: turnoActual.horaLlegada,
            horaInicio: minutosAHora(horaInicio),
            tiempoEspera
        })


        reloj += duracionAtencion

        // Registro en el historial la atención que acaba de terminar.
        const atencion = {
            tipo: turnoActual.tipo,
            motivo: turnoActual.motivo,
            horaLlegada: turnoActual.horaLlegada,
            horaInicio: minutosAHora(horaInicio),
            tiempoEspera: tiempoEspera
        }

        let mascotaRegistrada = turnoActual.mascota

        // Simulación del error solo para el turno de Toby.
        if (turnoActual.mascota === "Toby") {
            mascotaRegistrada = "Max"
        }

        editor.agregar(mascotaRegistrada, atencion)

        // Comparamos a quién se registró con la mascota del turno.
        if (mascotaRegistrada !== turnoActual.mascota) {
            console.log(`Error: la atención de ${turnoActual.mascota} se registró a nombre de ${mascotaRegistrada}.`)
            editor.deshacer()
            console.log("Se deshizo el registro equivocado.")
            editor.agregar(turnoActual.mascota, atencion)
            console.log(`La atención se registró correctamente a nombre de ${turnoActual.mascota}.`)
        }
    }
}

recepcion.llamarSiguiente();

// Con este console.log se muestra la hora de llegada, el inicio de la atención y la espera.
console.log("Reporte de la simulación:")

for (const resultado of resultados) {
    console.log(
        `${resultado.mascota} (${resultado.tipo}) | ` +
        `Llegó: ${resultado.horaLlegada} | ` +
        `Inicio: ${resultado.horaInicio} | ` +
        `Espera: ${resultado.tiempoEspera} minutos`
    )
}

console.log("\nHistoriales actualizados:")

for (const [mascota, historial] of registroClinico.historiales) {
    console.log(`Historial de ${mascota}:`)

    historial.recorrer((atencion) => {
        console.log(`  ${atencion.horaLlegada} | ` + `Inicio: ${atencion.horaInicio} | ` + `${atencion.tipo} | ${atencion.motivo} | ` + `Espera: ${atencion.tiempoEspera} minutos`)
    })
}