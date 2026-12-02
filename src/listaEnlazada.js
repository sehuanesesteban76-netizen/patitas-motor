const Node = require("./Nodo.js")

class linkedList{
    constructor(){
        this.head = null
        this.tail = null
        this.size = 0
    }

    addAtTheEnd(data){
        const newNode = new Node(data)

        if (this.head === null){
            this.head = newNode
            this.tail = newNode
        }else{
            this.tail.next = newNode
            this.tail = newNode
        }
        this.size += 1
    }

    addAtTheBeginning(data){
        const newNode = new Node(data)

        if (this.head === null){
            this.head = newNode
            this.tail = newNode
        }else{
            newNode.next = this.head
            this.head = newNode
        }
        this.size += 1
    }

    traverse(callback){
        let now = this.head
        while(now !== null){
            callback(now.data)
            now = now.next
        }
    }

    toArray(){
        let now = this.head 
        const datasArray = []
        while(now !== null){
            datasArray.push(now.data)
            now = now.next
        }
        return datasArray
    }

    isEmpty(){
        return this.size === 0
    }

    getSize(){
        return this.size
    }
}

module.exports = linkedList