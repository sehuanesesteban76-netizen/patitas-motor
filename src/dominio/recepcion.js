const cola = require("../estructuras/Cola")

class recepcion {
    constructor() {
        this.urgencias = new cola()
        this.generales = new cola()
    }

    registrarLlegada(turno) {
        if (turno.tipo === "general") {
            this.generales.encolar(turno)
        } else if (turno.tipo === "urgencia") {
            this.urgencias.encolar(turno)
        } else {
            return "Este turno no tiene un tipo valido"
        }

    }

    llamarSiguiente() {
        if (this.urgencias.estaVacia() && this.generales.estaVacia()) {
            console.log("No hay turnos en la sala de espera.");
            return null;
        }

        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        return this.generales.desencolar();
    }
}

module.exports = recepcion