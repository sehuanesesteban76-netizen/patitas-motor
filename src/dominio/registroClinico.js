const ListaEnlazada = require("../estructuras/listaEnlazada");

// I would call this class "clinicalRegistry"
class RegistroClinico{
    constructor(){
        this.historiales = new Map()
    }

    // I would call this method "registerAttention"
    registrarAtencion(mascota, atencion){
        if (!this.historiales.has(mascota)){
            this.historiales.set(mascota, new ListaEnlazada())
        }

        const historiales = this.historiales.get(mascota)
        historiales.agregarAlFinal(atencion)
    }
}

module.exports = RegistroClinico