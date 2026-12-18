const cola = require("./Cola")

class recepcion {
    constructor(){
        this.urgencias = new cola()
        this.generales = new cola()
    }

    registrarLlegada(turno){
        if (turno.tipo === "general"){
            this.generales.encolar(turno)
        }else if(turno.tipo === "urgencia"){
            this.urgencias.encolar(turno)
        }else{
            return "Este turno no tiene un tipo valido"
        }

    }

    llamarSiguiente(){
        if (this.urgencias.estaVacia()){
            return this.generales.desencolar()
        }else{
            return this.urgencias.desencolar()
        }
    }   
}

module.exports = recepcion