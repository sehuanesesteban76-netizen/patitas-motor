const Cola = require("../src/Cola")

const turnos = [
    {
        mascota: 'Lola',
        tutor: 'Camila',
        horaLlegada: '08:00',
        motivo: 'Vacunación'
    },
    {
        mascota: 'Toby',
        tutor: 'Andrés',
        horaLlegada: '08:05',
        motivo: 'Control general'
    },
    {
        mascota: 'Mía',
        tutor: 'Valentina',
        horaLlegada: '08:10',
        motivo: 'Revisión'
    },
    {
        mascota: 'Max',
        tutor: 'Juan',
        horaLlegada: '08:15',
        motivo: 'Cojera'
    },
    {
        mascota: 'Kira',
        tutor: 'Sofía',
        horaLlegada: '08:20',
        motivo: 'Herida en una pata'
    }
];

// Creo la sala de espera e ingreso los turnos.
const salaEspera = new Cola()

salaEspera.encolar(turnos[0])
salaEspera.encolar(turnos[1])
salaEspera.encolar(turnos[2])
salaEspera.encolar(turnos[3])
salaEspera.encolar(turnos[4])

console.log(salaEspera) //muestra el estado de la cola.

//Retiro los turnos en orden para comprobar FIFO.
// salaEspera.desencolar()
// salaEspera.desencolar()
// salaEspera.desencolar()
// salaEspera.desencolar()
// salaEspera.desencolar()

// console.log(salaEspera)