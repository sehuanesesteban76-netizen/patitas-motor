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
    }

    traverse(callback){
        let current = this.head
        while(current !== null){
            callback(current.data)
            current = current.next
        }
    }

    toArray(){
        let current = this.head 
        datasArray = []
        while(current !== null){
            datasArray.push(current.data)
            current = current.next
        }
    }
}

