const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);

        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this.cantidad += 1;
    }

    desapilar() {
        if (this.tope === null) {
            return null;
        }

        const datoEliminado = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad -= 1;

        return datoEliminado;
    }

    verTope() {
        if (this.tope === null) {
            return null;
        }

        return this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Pila;