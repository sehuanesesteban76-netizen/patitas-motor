const linkedList = require("./listaEnlazada")

class clinicaRegistry{
    constructor(){
        this.history = new Map()
    }

    registerAttention(pet, atention){
        if (!this.history.has(pet)){
            this.history.set(pet, new linkedList())
        }

        const history = this.history.get(pet)
        history.addAtTheEnd(atention)
    }
}

module.exports = clinicaRegistry