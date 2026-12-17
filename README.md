# Patitas Motor (v0.1)

## Descripción

Patitas Motor es un proyecto de JavaScript para organizar los historiales clínicos de las mascotas de una veterinaria, durante el Día 1 se construye el proyecto paso a paso: primero se crean nodos enlazados manualmente y luego se usan listas enlazadas para guardar, consultar y corregir las atenciones de cada mascota.

En el Mini-reto 4, el sistema reúne los historiales de Lola, Toby y Mía, y genera un reporte con sus atenciones, la cantidad de consultas, el costo total y la vacunación registrad, aqui se juntan las funcionalidades que hice en los mini-retos anteriores ahora en una funcion que guarda datos ya de mascotas.

## Objetivo del proyecto

Practicar el uso de nodos, listas enlazadas y referencias entre objetos para administrar historiales clínicos. Tambien se comparan las operaciones de una lista enlazada con las de un arreglo.

## Contenido del Día 1

### Mini-reto 1: El nodo y el primer historial

- Se crea la clase `Nodo`, con un dato y una referencia al siguiente nodo.
- Se construyen manualmente tres nodos con las atenciones de Lola.
- Se enlazan en orden cronológico y se recorre la cadena con un ciclo `while`.
- Se calcula el costo total del historial.
- En `bitacora.md` se dibuja la cadena de nodos y se explica qué ocurre al perder un enlace.

### Mini-reto 2: La lista enlazada

- Se crea la clase `ListaEnlazada`, que administra la cabeza, la cola y el tamaño de la lista.
- Se agregan métodos para insertar al inicio y al final.
- Se implementan métodos para recorrer la lista y convertir sus datos en un arreglo.
- Se comprueban los casos de lista vacía, un nodo y varios nodos.

### Mini-reto 3: Buscar, insertar y eliminar

- Se agrega la búsqueda de datos mediante una condición.
- Se inserta un nodo después de otro nodo que cumpla una condición.
- Se elimina el primer nodo que cumpla una condición.
- Se revisan casos como eliminar la cabeza, un nodo intermedio, la cola o un elemento que no existe.
- En `bitacora.md` se explican los casos borde y la complejidad de las operaciones.

### Mini-reto 4: Historiales de varias mascotas

- Se crea un registro clínico que relaciona cada mascota con su propia lista enlazada.
- Se cargan las atenciones de Lola, Toby y Mía.
- Se genera un reporte con los historiales, la cantidad de atenciones y el costo total por mascota.
- Se busca la vacunación de cada mascota y se muestra “Sin registro” si no tiene una.
- En `bitacora.md` se comparan las complejidades de una lista enlazada y un arreglo.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── listaEnlazada.js
│   ├── registroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── Nodos.js
│   └── lista.js
├── bitacora.md
└── README.md