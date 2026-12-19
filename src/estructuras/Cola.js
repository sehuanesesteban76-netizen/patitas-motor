const Nodo = require("./Nodo")

class Cola {
    constructor (){
        this.frente= null
        this.final = null
        this.cantidad = 0
    }

    // I would call this method "glue"
    encolar(dato){
        const nodo = new Nodo(dato)
        if (this.frente === null){
            this.frente = nodo
            this.final = nodo
        }else{
            this.final.siguiente = nodo
            this.final = nodo
        }
        this.cantidad += 1
    }

    // I would call this method "unglue"
    desencolar(){
        if (this.frente === null){
            return null
        }else{
            const nodoRetirado = this.frente
            this.frente = this.frente.siguiente

            if (this.frente === null){
                this.final = null
            }
            this.cantidad -= 1
            return nodoRetirado.dato
        }
    }

    // I would call this method "lookFront"
    verFrente(){
        if (this.frente === null){
            return null
        }else{
            const primero = this.frente
            return primero.dato
        }
    }

    // I would call this method "isEmpty"
    estaVacia(){
        if(this.frente === null){
            return true
        }else{
            return false
        }
    }

    // I would call this method "mSize" 
    tamanio(){
        return this.cantidad
    }
}


module.exports = Cola