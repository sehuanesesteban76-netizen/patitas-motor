const Nodo = require("./Nodo.js")

// I would call this class "ListaEnlazada"
class ListaEnlazada {
    constructor() {
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    // I  would call this method "addAtTheEnd"
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato)

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        } else {
            this.cola.siguiente = nuevoNodo
            this.cola = nuevoNodo
        }
        this.tamanio += 1
    }

    // I  would call this method "addAtTheBeginning"
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato)

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        } else {
            nuevoNodo.siguiente = this.cabeza
            this.cabeza = nuevoNodo
        }
        this.tamanio += 1
    }

    // I  would call this method "traverse"
    recorrer(funcion) {
        let actual = this.cabeza
        while (actual !== null) {
            funcion(actual.dato)
            actual = actual.siguiente
        }
    }

    // I  would call this method "toArray"
    aArreglo() {
        let actual = this.cabeza
        const arregloDatos = []
        while (actual !== null) {
            arregloDatos.push(actual.dato)
            actual = actual.siguiente
        }
        return arregloDatos
    }

    // I  would call this method "isEmpty"
    estaVacia() {
        return this.tamanio === 0
    }

    // I  would call this method "getSize"
    obtenerTamanio() {
        return this.tamanio
    }

    // I  would call this method "lookFor"
    buscar(condicion) {
        const dato = this.aArreglo()

        const datoEncontrado = dato.find((datoEncontrado) => {
            return condicion(datoEncontrado)
        })

        if (datoEncontrado === undefined) return null

        return datoEncontrado
    }

    // I  would call this method "insertAfterFrom"
    insertarDespuesDe(condicion, dato) {
        const nuevoNodo = new Nodo(dato)
        let nodo = null
        for (let actual = this.cabeza; actual !== null; actual = actual.siguiente) {
            if (condicion(actual.dato)) {
                nodo = actual
                break
            }
        }
        if (nodo === null) return null

        if (nodo === this.cola) {
            this.cola.siguiente = nuevoNodo
            this.cola = nuevoNodo
        } else {
            nuevoNodo.siguiente = nodo.siguiente
            nodo.siguiente = nuevoNodo
        }

        this.tamanio += 1
    }

    // I  would call this method "eliminate"
    eliminar(condicion) {
        let nodo = this.cabeza
        let nodoAnterior = null
        while (nodo !== null) {
            if (condicion(nodo.dato)) {
                if (nodoAnterior === null) {
                    this.cabeza = nodo.siguiente
                } else {
                    nodoAnterior.siguiente = nodo.siguiente
                }

                if (nodo === this.cola) {
                    this.cola = nodoAnterior
                }

                this.tamanio -= 1
                return nodo.dato
            }

            nodoAnterior = nodo
            nodo = nodo.siguiente
        }

        return null
    }

    tamanioRecursivo() {
        return this._contarDesde(this.cabeza);
    }

    _contarDesde(nodo) {
        if (nodo === null) {
            return 0;
        }

        return 1 + this._contarDesde(nodo.siguiente);
    }

    costoTotalRecursivo() {
        return this._sumarCostosDesde(this.cabeza);
    }

    _sumarCostosDesde(nodo) {
        if (nodo === null) {
            return 0;
        }

        return nodo.dato.costo + this._sumarCostosDesde(nodo.siguiente);
    }

    buscarRecursivo(condicion) {
        return this._buscarDesde(this.cabeza, condicion);
    }

    _buscarDesde(nodo, condicion) {
        if (nodo === null) {
            return null;
        }

        if (condicion(nodo.dato)) {
            return nodo.dato;
        }

        return this._buscarDesde(nodo.siguiente, condicion);
    }

    imprimirAlReves() {
        function imprimirDesde(nodo) {
            if (nodo === null) {
                return;
            }

            imprimirDesde(nodo.siguiente);
            console.log(nodo.dato);
        }

        imprimirDesde(this.cabeza);
    }

}

module.exports = ListaEnlazada