const Recepcion = require("./recepcion")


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
];

// Con esta funcion convierto las horas que me dan en minutos 
function horaAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

// Con esta funcion convierto nuevamente esos minutos en  horas
function minutosAHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutosRestantes).padStart(2, "0")}`;
}

const recepcion = new Recepcion();

let reloj = horaAMinutos(turnos[0].horaLlegada);
const duracionAtencion = 20;
let indice = 0;
const resultados = [];


while (indice < turnos.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {

    while (indice < turnos.length && horaAMinutos(turnos[indice].horaLlegada) <= reloj) {
        recepcion.registrarLlegada(turnos[indice]);
        indice += 1;
    }

    if (recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia() && indice < turnos.length) {
        reloj = horaAMinutos(turnos[indice].horaLlegada);
    }

    const turnoActual = recepcion.llamarSiguiente();

    if (turnoActual !== null) {
        const horaLlegada = horaAMinutos(turnoActual.horaLlegada);
        const horaInicio = reloj;
        const tiempoEspera = horaInicio - horaLlegada;

        resultados.push({
            mascota: turnoActual.mascota,
            tipo: turnoActual.tipo,
            horaLlegada: turnoActual.horaLlegada,
            horaInicio: minutosAHora(horaInicio),
            tiempoEspera
        });


        reloj += duracionAtencion;
    }
}

// Con este console.log se muestra la hora de llegada, el inicio de la atención y la espera.
console.log("Reporte de la simulación:");

for (const resultado of resultados) {
    console.log(
        `${resultado.mascota} (${resultado.tipo}) | ` +
        `Llegó: ${resultado.horaLlegada} | ` +
        `Inicio: ${resultado.horaInicio} | ` +
        `Espera: ${resultado.tiempoEspera} minutos`
    );
}