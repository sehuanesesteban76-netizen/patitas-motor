# Patitas Motor (v0.2)

## Descripción

Patitas Motor es un proyecto de JavaScript para administrar los historiales clínicos de las mascotas de una veterinaria. Durante los mini-retos se construyen y conectan distintas estructuras de datos para registrar atenciones, organizar turnos y corregir acciones.

La versión v0.2 integra nodos, listas enlazadas, colas y pilas en una simulación de una mañana en la clínica.

## Objetivo del proyecto

Practicar el uso de estructuras de datos y comprender cómo se pueden combinar para resolver situaciones de un sistema veterinario.

## Funcionalidades

- Crear nodos y enlazarlos para guardar atenciones.
- Usar listas enlazadas para administrar el historial de cada mascota.
- Buscar, insertar y eliminar atenciones mediante condiciones.
- Organizar los turnos con dos colas: urgencias y generales.
- Dar prioridad a urgencias, conservando el orden de llegada dentro de cada cola.
- Simular una mañana con siete turnos y calcular sus horas de atención y tiempos de espera.
- Guardar las atenciones terminadas en los historiales de las mascotas.
- Usar un editor con pilas para deshacer y rehacer acciones.
- Manejar el intento de llamar un turno cuando la sala está vacía sin producir un error.

## Mini-retos del Día 1

### Mini-reto 1: El nodo y el primer historial

- Se crea la clase `Nodo`, con un dato y una referencia al siguiente nodo.
- Se construyen manualmente tres nodos con las atenciones de Lola.
- Se enlazan en orden cronológico y se recorre la cadena con un ciclo `while`.
- Se calcula el costo total del historial.

### Mini-reto 2: La lista enlazada

- Se crea la clase `ListaEnlazada`, que administra la cabeza, la cola y el tamaño.
- Se agregan métodos para insertar al inicio y al final.
- Se implementan métodos para recorrer la lista y convertir sus datos en un arreglo.
- Se comprueban los casos de lista vacía, un nodo y varios nodos.

### Mini-reto 3: Buscar, insertar y eliminar

- Se agrega la búsqueda de datos mediante una condición.
- Se inserta un nodo después de otro nodo que cumpla una condición.
- Se elimina el primer nodo que cumpla una condición.
- Se revisan casos como eliminar la cabeza, un nodo intermedio, la cola o un elemento inexistente.

### Mini-reto 4: Historiales de varias mascotas

- Se crea un registro clínico que relaciona cada mascota con su propia lista enlazada.
- Se cargan las atenciones de Lola, Toby y Mía.
- Se genera un reporte con los historiales, la cantidad de atenciones y el costo total por mascota.
- Se busca la vacunación de cada mascota y se muestra “Sin registro” si no tiene una.

## Mini-retos del Día 2

### Mini-reto 5: Sala de espera con cola FIFO

- Se implementa una cola con nodos y referencias al frente y al final.
- Se encolan y desencolan turnos conservando el orden FIFO.
- Se compara el rendimiento de la cola con las operaciones `push` y `shift` de un arreglo.

### Mini-reto 6: Recepción con prioridad

- Se administran dos colas: una para urgencias y otra para turnos generales.
- Se atienden primero las urgencias que ya llegaron.
- Se simulan siete turnos, con atenciones de 20 minutos.
- Se muestran las horas de llegada e inicio y el tiempo de espera.

### Mini-reto 7: Deshacer y rehacer

- Se implementa una pila LIFO usando nodos.
- Se crea un editor que registra acciones sobre los historiales clínicos.
- Se usan dos pilas para deshacer y rehacer acciones.
- Una acción nueva vacía la pila de rehacer.

### Mini-reto 8: Patitas v0.2, la recepción completa

- Se integra la recepción con el editor y los historiales clínicos.
- Cada atención terminada se registra en el historial de la mascota.
- Se simula un error de registro y se corrige con la acción de deshacer.
- Se muestra el reporte de la mañana y los historiales actualizados.
- Se verifica que llamar un turno con la sala vacía no produzca un error.

## Ejecución

Para mostrar el reporte clínico del Día 1, ejecuta desde la carpeta principal:

```bash
node src/reporte.js