## Patitas Motor v1.0

Patitas Motor es un proyecto de práctica hecho en JavaScript y Node.js que simula el trabajo de una clínica veterinaria: organiza los turnos, registra las atenciones en el historial de cada mascota y permite corregir registros. También incluye un catálogo de servicios organizado por categorías.

### Estructuras principales

| Estructura | Uso en Patitas |
|---|---|
| `Nodo` | Guarda un dato y la referencia al siguiente nodo. |
| `ListaEnlazada` | Conserva las atenciones del historial de cada mascota. También tiene operaciones recursivas. |
| `Cola` | Organiza los turnos de la sala de espera según el orden de llegada. |
| `Pila` | Permite deshacer y rehacer acciones del registro clínico. |
| `Map` | Relaciona el nombre de cada mascota con su historial. |
| Catálogo anidado | Organiza servicios y categorías dentro de otras categorías. |

### Mini-retos del Día 3

#### Mini-reto 9: Catálogo de servicios

Se crea un catálogo anidado para organizar los servicios de la clínica. Se usan funciones recursivas para recorrerlo, contar y listar servicios y calcular el precio de un paquete.

#### Mini-reto 10: Búsquedas recursivas

Se implementan búsquedas recursivas en el catálogo para encontrar servicios, obtener la ruta de un servicio y filtrar servicios por su precio.

#### Mini-reto 11: Recursión en listas enlazadas

Se agregan operaciones recursivas para trabajar con listas enlazadas y se comparan con sus versiones iterativas. También se observa qué ocurre cuando una lista tiene muchos nodos y la recursión supera la capacidad de la pila de llamadas.

#### Mini-reto 12: Integración del motor

Se integran el catálogo, la recepción, las colas, las pilas y los historiales en una demostración. La simulación muestra los turnos atendidos, registra cada atención, corrige un registro equivocado con deshacer y presenta los historiales finales. También contempla el caso de llamar al siguiente turno cuando la sala está vacía.

## Ejecución

Ejecuta los comandos desde la carpeta principal del proyecto.

Para iniciar la demostración completa:

```bash
node demo.js
```

Para ejecutar las pruebas generales de las estructuras:

```bash
node pruebas/todo.js
```

Para mostrar el reporte clínico del Día 1:

```bash
node src/reporte.js
```