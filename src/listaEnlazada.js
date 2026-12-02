const Node = require("./Nodo.js")

class linkedList {
    constructor() {
        this.head = null
        this.tail = null
        this.size = 0
    }

    addAtTheEnd(data) {
        const newNode = new Node(data)

        if (this.head === null) {
            this.head = newNode
            this.tail = newNode
        } else {
            this.tail.next = newNode
            this.tail = newNode
        }
        this.size += 1
    }

    addAtTheBeginning(data) {
        const newNode = new Node(data)

        if (this.head === null) {
            this.head = newNode
            this.tail = newNode
        } else {
            newNode.next = this.head
            this.head = newNode
        }
        this.size += 1
    }

    traverse(callback) {
        let now = this.head
        while (now !== null) {
            callback(now.data)
            now = now.next
        }
    }

    toArray() {
        let now = this.head
        const datasArray = []
        while (now !== null) {
            datasArray.push(now.data)
            now = now.next
        }
        return datasArray
    }

    isEmpty() {
        return this.size === 0
    }

    getSize() {
        return this.size
    }

    lookFor(condition) {
        const data = this.toArray()

        const fact = data.find((fact) => {
            return condition(fact)
        })

        if (fact === undefined) return null

        return fact
    }

    insertAfterfrom(condition, data) {
        const newNode = new Node(data)
        let node = null
        for (let now = this.head; now !== null; now = now.next) {
            if (condition(now.data)) {
                node = now
                break
            }
        }
        if (node === null) return null

        if (node === this.tail) {
            this.tail.next = newNode
            this.tail = newNode
        } else {
            newNode.next = node.next
            node.next = newNode
        }

        this.size += 1
    }

    eliminate(condition) {
        let node = this.head
        let beforeNode = null
        while (node !== null) {
            if (condition(node.data)) {
                if (beforeNode === null) {
                    this.head = node.next
                } else {
                    beforeNode.next = node.next
                }

                if (node === this.tail) {
                    this.tail = beforeNode
                }

                this.size -= 1
                return node.data
            }

            beforeNode = node
            node = node.next
        }

        return null
    }

}

module.exports = linkedList