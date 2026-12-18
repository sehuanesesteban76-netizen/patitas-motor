const RegistroClinico = require("../src/registroClinico")
const Editor = require("../src/editor")

const registro = new RegistroClinico()
const editor = new Editor(registro)

const mascota = "Lola"

const atencionA = { motivo: "A" }
const atencionB = { motivo: "B" }
const atencionC = { motivo: "C" }

// Muestra las atenciones de Lola en el orden en que están en su historial.
function mostrarHistorial(paso) {
    const historial = registro.historiales.get(mascota)

    let atenciones = []

    if (historial !== undefined) {
        const arregloAtenciones = historial.aArreglo()

        for (const atencion of arregloAtenciones) {
            atenciones.push(atencion.motivo)
        }
    }
    console.log(`${paso}:`, atenciones)
}

editor.agregar(mascota, atencionA)
mostrarHistorial("1. Agregar A")

editor.agregar(mascota, atencionB)
mostrarHistorial("2. Agregar B")

editor.eliminar(mascota, atencion => atencion === atencionA)
mostrarHistorial("3. Eliminar A")

editor.deshacer()
mostrarHistorial("4. Deshacer")

editor.deshacer()
mostrarHistorial("5. Deshacer")

editor.rehacer()
mostrarHistorial("6. Rehacer")

editor.agregar(mascota, atencionC)
mostrarHistorial("7. Agregar C")

const resultado = editor.rehacer()
console.log("8. Resultado del ultimo rehacer:", resultado)
mostrarHistorial("8. Historial después del rehacer")