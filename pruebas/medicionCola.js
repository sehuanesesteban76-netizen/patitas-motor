const Cola = require('../src/Cola');

const cantidad = 100000;

// Se crean los turnos antes de iniciar los cronómetros.
const turnos = Array.from({ length: cantidad }, (_, i) => ({
    mascota: `Mascota ${i + 1}`,
    tutor: `Tutor ${i + 1}`,
    horaLlegada: '08:00',
    motivo: 'Prueba'
}));

const cola = new Cola();

console.time('Cola: encolar');
for (const turno of turnos) {
    cola.encolar(turno);
}
console.timeEnd('Cola: encolar');

console.time('Cola: desencolar');
for (let i = 0; i < cantidad; i++) {
    cola.desencolar();
}
console.timeEnd('Cola: desencolar');

const arreglo = [];

console.time('Arreglo: push');
for (const turno of turnos) {
    arreglo.push(turno);
}
console.timeEnd('Arreglo: push');

console.time('Arreglo: shift');
for (let i = 0; i < cantidad; i++) {
    arreglo.shift();
}
console.timeEnd('Arreglo: shift');