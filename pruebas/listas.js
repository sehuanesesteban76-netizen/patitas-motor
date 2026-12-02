const linkedList = require("../src/listaEnlazada")

//--------------------------------------------------- tests of a blank list ----------------------------------------------------

//--- Add at the beginning in the list ---------

console.log("\n1. tests of a blank list")
console.log("\n- Here is the test of add at the beginning in a blank list")

const history1 = new linkedList()

const weightControl = {
    motive: "weightControl",
    veterinarian: "Dra. Ríos",
    cost: 40000
}

history1.addAtTheBeginning(weightControl)

console.log("\nFirst data: ", history1.head.data.motive)
console.log("Last data: ", history1.tail.data.motive)
console.log("Is the same node: ", history1.head === history1.tail)
console.log("Size: ", history1.getSize())
console.log("List's data: ", history1.toArray())


//--- Add at the end in the list ---------

console.log("\n- Here is the test of add at the end in a blank list")

const history2 = new linkedList()

const vaccination = {
    motive: "Vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000
}

history2.addAtTheBeginning(vaccination)

console.log("\nFirst data: ", history2.head.data.motive)
console.log("Last data: ", history2.tail.data.motive)
console.log("Is the same node: ", history2.head === history2.tail)
console.log("Size: ", history2.getSize())
console.log("List's data: ", history2.toArray())


//--------------------------------------------------- tests of a list with a node ----------------------------------------------------

console.log("\n2. tests of a list with a node")

//--- Add at the beginning in the list ---------
console.log("\n- Here is the test of add at the beginning in a list with a node")

const history3 = new linkedList
history3.addAtTheBeginning(vaccination)
history3.addAtTheBeginning(weightControl)

console.log("\nHead: ", history3.head.data)
console.log("Tail: ", history3.tail.data)
console.log("Is the same node: ", history3.head === history3.tail)
console.log("Size: ", history3.getSize())
console.log("List's data: ", history3.toArray())


//--- Add at the end in the list ---------

console.log("\n- Here is the test of add at the end in a list with a node")

const history4 = new linkedList
history4.addAtTheEnd(vaccination)
history4.addAtTheEnd(weightControl)

console.log("\nHead: ", history4.head.data)
console.log("Tail: ", history4.tail.data)
console.log("Is the same node: ", history4.head === history4.tail)
console.log("Size: ", history4.getSize())
console.log("List's data: ", history4.toArray())


//--------------------------------------------------- tests of a list with many nodes ----------------------------------------------------

console.log("\n3. tests of a list with many nodes")

//--- Add at the beginning in the list ---------

const history5 = new linkedList()

const dentalCleaning = {
    motive: "Dental Cleaning",
    veterinarian: "Dr.Ríos",
    cost: 150000
}
history5.addAtTheBeginning(vaccination)
history5.addAtTheBeginning(weightControl)
history5.addAtTheBeginning(dentalCleaning)

console.log("\nHead: ", history5.head.data)
console.log("Tail: ", history5.tail.data)
console.log("Size: ", history5.getSize())
console.log("List's data: ", history5.toArray())


//--- Add at the end in the list ---------

const history6 = new linkedList()


history6.addAtTheEnd(vaccination)
history6.addAtTheEnd(weightControl)
history6.addAtTheEnd(dentalCleaning)

console.log("\nHead: ", history6.head.data)
console.log("Tail: ", history6.tail.data)
console.log("Size: ", history6.getSize())
console.log("List's data: ", history6.toArray())
