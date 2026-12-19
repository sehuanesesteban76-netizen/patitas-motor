const Pila = require("../estructuras/Pila")

class Editor {
    constructor(registroClinico) {
        this.registroClinico = registroClinico
        this.pilaDeshacer = new Pila()
        this.pilaRehacer = new Pila()
    }

    agregar(mascota, atencion) {
        this.registroClinico.registrarAtencion(mascota, atencion)


        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }


        // Guarde que se agrego para poder quitarlo al deshacer.
        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion
        })
    }

    eliminar(mascota, condicion) {
        const historial = this.registroClinico.historiales.get(mascota)

        if (historial === undefined) {
            return null;
        }

        // Buscamos la atención y la que está justo antes de ella.
        let nodoActual = historial.cabeza
        let nodoAnterior = null

        while (nodoActual !== null && !condicion(nodoActual.dato)) {
            nodoAnterior = nodoActual
            nodoActual = nodoActual.siguiente
        }

        if (nodoActual === null) {
            return null
        }

        const atencionEliminada = nodoActual.dato
        let atencionAnterior = null

        if (nodoAnterior !== null) {
            atencionAnterior = nodoAnterior.dato
        }

        historial.eliminar(condicion)

        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }   

        // Aqui guarde los datos necesarios para restaurar el deshacer.
        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota: mascota,
            atencion: atencionEliminada,
            atencionAnterior: atencionAnterior
        });

        return atencionEliminada
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar()

        if (accion === null) {
            return null
        }

        if (accion.tipo === "agregar") {

            const historial = this.registroClinico.historiales.get(accion.mascota)

            historial.eliminar(atencion => atencion === accion.atencion)

        } else if (accion.tipo === "eliminar") {

            const historial = this.registroClinico.historiales.get(accion.mascota)

            if (accion.atencionAnterior === null) {
                historial.agregarAlInicio(accion.atencion)
            } else {
                historial.insertarDespuesDe(
                    atencion => atencion === accion.atencionAnterior,
                    accion.atencion
                )
            }
        }

        // La acción queda disponible para rehacerla.
        this.pilaRehacer.apilar(accion)

        return accion
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar()

        if (accion === null) {
            return null
        }

        if (accion.tipo === "agregar") {

            this.registroClinico.registrarAtencion(
                accion.mascota,
                accion.atencion
            )
        } else if (accion.tipo === "eliminar") {
            const historial = this.registroClinico.historiales.get(accion.mascota)

            historial.eliminar(
                atencion => atencion === accion.atencion
            )
        }

        // La acción queda disponible para deshacerla otra vez.
        this.pilaDeshacer.apilar(accion)

        return accion
    }
}

module.exports = Editor