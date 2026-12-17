const clinicaRegistry = require("./registroClinico")


//  Here in an array  I did de attentions that I will use for the report 
const atentions = [
    {
        pet: 'Lola',
        date: '02/02',
        motive: 'Annual vaccination',
        veterinarian: 'Dr. Ríos',
        cost: 85000
    },
    {
        pet: 'Lola',
        date: '15/03',
        motive: 'Weight check',
        veterinarian: 'Dr. Gómez',
        cost: 40000
    },
    {
        pet: 'Lola',
        date: '20/05',
        motive: 'Dental cleaning',
        veterinarian: 'Dr. Ríos',
        cost: 150000
    },
    {
        pet: 'Toby',
        date: '10/01',
        motive: 'Limping consultation',
        veterinarian: 'Dr. Gómez',
        cost: 60000
    },
    {
        pet: 'Toby',
        date: '12/01',
        motive: 'Paw X-ray',
        veterinarian: 'Dr. Gómez',
        cost: 120000
    },
    {
        pet: 'Toby',
        date: '05/04',
        motive: 'Annual vaccination',
        veterinarian: 'Dr. Ríos',
        cost: 85000
    },
    {
        pet: 'Mía',
        date: '18/02',
        motive: 'Spaying',
        veterinarian: 'Dr. Ríos',
        cost: 280000
    },
    {
        pet: 'Mía',
        date: '25/02',
        motive: 'Post-surgical checkup',
        veterinarian: 'Dr. Ríos',
        cost: 0
    }
];

// Here  I did the registry where I did the registries
const registry = new clinicaRegistry()

// With this cicle I registried each pet with their linked list (Attentions)
for (const appointment of atentions) {
    const pet = appointment.pet
    const attention = {
        date: appointment.date,
        motive: appointment.motive,
        veterinarian: appointment.veterinarian,
        cost: appointment.cost
    }

    registry.registerAttention(pet, attention)
}

// With this cicle I show the pet's history, size, and the cost for pet 

for(const [pet, history] of registry.history){
    console.log (pet, " su historial es: ", history)
    console.log (pet, " Apariciones: ", history.size)
    let counterCost = 0
    let now =  history.head
    while (now !== null){
        counterCost += now.data.cost
        now = now.next
    }
    
    console.log (pet, " costo total: ", counterCost)
}

// with this function and cicle  I found the las vaccination and if the attention hasn't it, it will show the message "Sin registro"
function lastVaccination(attention) {
    return attention.motive.toLowerCase().includes("annual vaccination")
}

for (const [pet, history] of registry.history) {
    const namePet = pet
    const registryPet = history
    const found = registryPet.lookFor(lastVaccination)
    if (found === null){
        console.log(pet, " Sin registro")
    }else{
        console.log(namePet, " ", found)
    }
}