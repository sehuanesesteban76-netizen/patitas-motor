# Bitacora - Historial de Lola - Reto 1 (Dia 1)

- Nodos enlazados

Cada nodo contiene una atencion osea el (dato) y una referencia al siguiente nodo (siguiente).

cabeza
   |
   v
 ____________________________         ____________________________
| Nodo 1                     |       | Nodo 2                     |
| date:                      |       | date:                      |
|   Date: 02/02              |       |   Date: 15/03              |
|   Motive: Vacunation       |       |   Motive: Weiht control    |
|  Veterinarian: Dra. Rios   |       |   Veterinarian: Dr. Gomez  |
|   Cost: $85.000            |       |   Cost: $40.000            |
|   Next: Nodo 2             | ----> |   Next: Nodo 3             |
|____________________________|       |____________________________|
                                                    |
                                                    v
                                      ____________________________
                                     | Nodo 3                     |
                                     | date:                      |
                                     |   Date: 20/05              |
                                     |   Motive: Dental cleaning  |
                                     |   Veterinarian: Dra. Rios  |
                                     |   Cost: $150.000           |
                                     |   Next: null               | ----> null
                                     |____________________________|


El recorrido empieza en cabeza y va a los tres nodos en orden y al encontrar null termina el ciclo y ya al final el costo total es $275.000.

-Enlace perdido

Para romper la conexion del primer nodo con el segundo y etc se tiene que ejecutar:
cabeza.siguiente = null

cabeza
   |
   v
 ____________________________ 
| Nodo 1                     |
| date:                      |
|   Date: 02/02              |
|   Motive: Vacunacion       |
|   Veterinarian: Dra. Rios  |
|   Cost: $85.000            |
|   Next: null               | ----> null
|____________________________|

Y asi los otros nodos quedan fuera del recorrido desde cabeza

Y asi el recorrido solo entra al node de vacunation y al avanzar desde el primer nodo encuentra null y termina el while, asi que asi se ve que el enlace del nodo 1 al nodo 2 y del nodo 2 al 3 y ect se pierde, ya que el enlace del nodo 1 esta es con null y los otros nodes se pierden, si se calcula de nuevo el total desde cabeza el resultado va a ser solo $85.000 porque solo se visita el primer nodo.


## MiniReto 2 

### Punto 1: dibujos antes de programar

1. Lista vacía  (Agregue al incio)
No hay nodos y cabeza y cola apuntan a null.
__________________________
| Blank list              |
| Head: null              | ────> null
| Tail: null              | ────> null
| size: 0                 |
|_________________________|

2. Lista con un nodo (Agregue al incio)
Cabeza y cola apuntan al mismo nodo.

  Head
   |
   v
 _________________________
| Nodo 1                  |
| data: Vacunacion        |
| Next: null              | ────> null
|_________________________|
    ^
    |
   Tail

Size: 1


3. Lista con varios nodos (Agregue al inicio)
La cabeza apunta al primero y cola al ultimo.

  Head                                 Tail
   |                                    |
   v                                    v
 _________________________         _________________________
| Nodo 1                  |       | Nodo 2                  |
| Data: Vacunacion        |       | Data: Control de peso   |
| Next: Nodo 2            | ────> | Next: null              | ──> null
|_________________________|       |_________________________|

Size: 2


4. Agregar  al final de una lista vacia 

     Head
      │
      v
┌────────────────────────┐
│ Nodo 1                 │
│ Data: Vacunacion       │
│ Next: null             │ ────> null
└────────────────────────┘
      ^
      │
     Tail

Size: 1

5. Agregar al final de una lista con un nodo

     Head                             Tail
      │                                │
      v                                v
┌────────────────────────┐      ┌────────────────────────┐
│ Nodo 1                 │      │ Nodo 2                 │
│ Data: Vacunacion       │      │ Data: Control de peso  │
│ Next: Nodo 2           │ ───► │ Next: null             │ ────► null
└────────────────────────┘      └────────────────────────┘

Size: 2

6. Agregar al final de una lista con varios nodos

    Head                                                             Tail
      │                                                                │
      ▼                                                                ▼
┌────────────────────────┐      ┌────────────────────────┐      ┌────────────────────────┐
│ Nodo 1                 │      │ Nodo 2                 │      │ Nodo 3                 │
│ Data: Vacunacion       │      │ Data: Control de peso  │      │ Data: Limpieza dental  │
│ Next: Nodo 2           │ ───► │ Next: Nodo 3           │ ───► │ Next: null             │ ────► null
└────────────────────────┘      └────────────────────────┘      └────────────────────────┘

Size: 3

### Verificacion de complejidad

Verifique que mis funciones agregarAlInicio y agregarAlFinal cumplieran con la complejidad O(1) ya que si se ve en las funciones las posiciones y los enlaces de cada nodo lo hago directamente con lo que se pide, un ejemplo con la funcion addTheBeginning cuando agrego un nuevo nodo en una lista que ya tiene nodos enlazo primero a mi nuevo nodo el siguiente nodo va a ser el que estaba en la cabeza y a mi nuevo nodo lo pongo directamente en la cabeza asi que la funcion no tiene  que ir uno por uno verificando que eso ya seria un complejidad O(n).

## MiniReto 3

### Punto 3 - Dibujos antes de programar la eliminacion

Para los tres casos empiezo con la misma lista de tres nodos.


    Head                                                        Tail
      |                                                           |
      v                                                           v
 ________________________    ________________________    ________________________
| Node 1                 |  | Node 2                 |  | Node 3                 |
| Data: Vaccination      |  | Data: Weight control   |  | Data: Dental cleaning  |
| Next: Node 2           |->| Next: Node 3           |->| Next: null             |--> null
|________________________|  |________________________|  |________________________|

Size: 3


#### 1. Eliminar Head

Elimino Node 1, Head pasa a Node 2 que era el siguiente de Node 1.
Tail sigue apuntando a Node 3 y Size baja de 3 a 2.


    Head                           Tail
      |                              |
      v                              v
 ________________________    ________________________
| Node 2                 |  | Node 3                 |
| Data: Weight control   |  | Data: Dental cleaning  |
| Next: Node 3           |->| Next: null             |--> null
|________________________|  |________________________|

Size: 2


#### 2. Eliminar un nodo del medio

Elimino Node 2 y cambio el Next de Node 1 para que apunte a Node 3.
Head sigue en Node 1, Tail sigue en Node 3 y Size baja de 3 a 2.


    Head                           Tail
      |                              |
      v                              v
 ________________________    ________________________
| Node 1                 |  | Node 3                 |
| Data: Vaccination      |  | Data: Dental cleaning  |
| Next: Node 3           |->| Next: null             |--> null
|________________________|  |________________________|

Size: 2


#### 3. Eliminar Tail

Elimino Node 3 y node 2 queda de ultimo, asi que su Next queda en null
y Tail pasa a Node 2 head sigue en Node 1 y Size baja de 3 a 2.


    Head                           Tail
      |                              |
      v                              v
 ________________________    ________________________
| Node 1                 |  | Node 2                 |
| Data: Vaccination      |  | Data: Weight control   |
| Next: Node 2           |->| Next: null             |--> null
|________________________|  |________________________|

Size: 2


### Punto 6 - Complejidad de los metodos

n es la cantidad de nodos que tiene la lista.

| Metodo          | Tiempo en el peor caso | Espacio extra | Por que                                                                                                                            |
| --------------- |
| buscar         | O(n)                   | O(n)          | Primero uso aArreglo para guardar los datos de todos los nodos en un arreglo y despues busco la primera coincidencia.               |
| insertarDespuesDe | O(n)                   | O(1)          | Recorro la lista hasta encontrar el primer nodo que cumple la condicion. Cuando lo encuentro, solo cambio unos pocos enlaces.      |
| eliminar       | O(n)                   | O(1)          | Recorro la lista hasta encontrar el primer nodo que cumple la condicion. Durante el recorrido guardo el nodo actual y el anterior. |

#### Por que eliminar la cola requiere recorrer la lista

Si tengo Node 1 → Node 2 → Node 3, Tail apunta a Node 3. Cada nodo solo tiene
un Next para avanzar, asi que desde Node 3 no puedo regresar a Node 2.

Para eliminar Node 3, empiezo desde Head y voy guardando el nodo anterior.
Cuando llego a Node 3, ya tengo guardado Node 2. Entonces dejo el Next de
Node 2 en null y hago que Tail apunte a Node 2.

Eliminar la cola toma O(n) porque tengo que recorrer la lista para llegar
al nodo anterior. Cambiar Next y Tail toma O(1) una vez lo encuentro.


## Mini-reto 4

### Punto 4: Comparación entre lista enlazada y arreglo

| Operación                      | Lista enlazada |                Arreglo                 | Explicación                                                                                                        |
| :----------------------------- | :------------: | :------------------------------------: | :----------------------------------------------------------------------------------------------------------------- |
| Agregar al final               |      O(1)      | O(1) salvo cuando se amplia el arreglo | La lista usa `tail` para enlazar el nuevo nodo. El arreglo usa `push`; ocasionalmente necesita ampliar su espacio. |
| Agregar al inicio              |      O(1)      |                  O(n)                  | La lista enlazada solo cambia `head`. El arreglo debe desplazar los elementos al usar el metodo `unshift`.         |
| Acceder a la atención número k |      O(n)      |                  O(1)                  | La lista avanza desde `head` hasta k. El arreglo accede directamente por el índice de ese elemento.                |
| Buscar una atención            |      O(n)      |                  O(n)                  | En ambas estructuras puede ser necesario revisar los elementos uno por uno.                                        |
| Eliminar la primera atención   |      O(1)      |                  O(n)                  | La lista mueve `head` al siguiente nodo. El arreglo desplaza los elementos al usar `shift`.                        |

# Dia 2

### Mini-reto 5: La sala de espera

#### Punto 1: Estado de la cola

Una cola sigue el principio **FIFO** (*First In, First Out*): la primera mascota que llega es la primera en ser atendida. `frente` señala el turno que sigue y `final` señala el último turno de la fila.

##### Cola vacía

```text
frente → null
final  → null
```

##### Después de encolar a Lola

```text
frente
  ↓
[Lola | next: null]
  ↑
final
```

Lola es la única en la cola, por eso `frente` y `final` señalan al mismo nodo que es ella.

##### Después de encolar a Toby

```text
frente                         final
  ↓                              ↓
[Lola] ──next──> [Toby | next: null]
```

Lola sigue al frente porque llegó primero. Toby queda al final.

##### Después de encolar a Mía

```text
frente                                      final
  ↓                                           ↓
[Lola] ──next──> [Toby] ──next──> [Mía | next: null]
```

Mía queda al final. Su referencia `next` es `null` porque todavía no hay otro turno detrás.

##### Después de desencolar una vez

Se atiende y se retira a Lola. `frente` avanza al nodo de Toby y `final` continúa señalando a Mía.

```text
frente                         final
  ↓                              ↓
[Toby] ──next──> [Mía | next: null]
```

El siguiente turno será Toby. Lola ya no forma parte de la cola.


### Punto 5: comparación de Cola y arreglo

Para comparar las dos implementaciones, medi cuanto tardan en agregar y retirar 100.000 turnos. Usé `console.time()` y `console.timeEnd()`.

| Implementación | Operación | Cantidad | Tiempo obtenido |
|:--|:--|--:|--:|
| Cola basada en nodos | `encolar` | 100.000 turnos | 9.768 ms |
| Cola basada en nodos | `desencolar` | 100.000 turnos | 1.169 ms |
| Arreglo | `push` | 100.000 turnos | 2.889 ms |
| Arreglo | `shift` | 100.000 turnos | 13.789 s |

El arreglo fue más rápido para agregar los turnos con `push`. Para retirarlos, `shift` tardó mucho más que `desencolar` en mi medición. Esto ocurre porque `shift` debe mover los elementos restantes para que el siguiente quede al principio. La Cola retira el turno actualizando la referencia `frente`.

### Punto 6: complejidad de las operaciones

| Operación | Cola basada en nodos | Arreglo | Explicación |
|:--|:--:|:--:|:--|
| Agregar al final | O(1) | O(1) amortizado con `push` | La Cola enlaza un nodo usando `final`. El arreglo agrega al final; algunas veces necesita ampliar su espacio. |
| Retirar del frente | O(1) | O(n) con `shift` | La Cola mueve `frente` al siguiente nodo. El arreglo desplaza los elementos restantes. |

Los tiempos pueden variar según el computador, por ejemplo la comparación muestra que, para esta prueba, retirar elementos del frente fue mucho más rápido con la Cola basada en nodos que con `shift`.

## MiniReto 6: Urgencias Primero

### Punto 2: cálculo manual del orden de atención

Cada atención dura 20 minutos y se atiende primero a las urgencias que ya llegaron; si no hay urgencias esperando, se atiende a la siguiente consulta general.

| Orden | Mascota | Tipo | Hora de llegada | Inicio de atención | Tiempo de espera |
|:--:|:--|:--|:--:|:--:|--:|
| 1 | Toby | General | 08:00 | 08:00 | 0 minutos |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 minutos |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 minutos |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 minutos |
| 5 | Max | General | 08:05 | 09:20 | 75 minutos |
| 6 | Simón | General | 08:20 | 09:40 | 80 minutos |
| 7 | Nala | General | 08:40 | 10:00 | 80 minutos |

Toby empieza a las 08:00 y termina a las 08:20. Para esa hora ya llegaron Max, Luna y Simón. Como Luna es una urgencia, se atiende primero.

El tiempo de espera se calcula restando la hora de llegada de la hora de inicio de atención. En el caso de Luna: 08:20 − 08:10 = 10 minutos.

### Punto 5: Tiempo promedio de espera

Para calcular el promedio de espera, sumé los minutos que esperó cada mascota y dividí el resultado entre la cantidad de turnos de su tipo.

| Tipo de turno | Tiempos de espera | Cálculo | Promedio |
|---|---|---:|---:|
| Urgencia | Luna: 10 min, Kira: 15 min, Rocky: 0 min | (10 + 15 + 0) / 3 | 8,33 min |
| General | Toby: 0 min, Max: 75 min, Simón: 80 min, Nala: 80 min | (0 + 75 + 80 + 80) / 4 | 58,75 min |

El promedio de espera de los turnos de urgencia fue de **8,33 minutos** y el de los turnos generales fue de **58,75 minutos**, la diferencia es porque los turnos de urgencia tienen prioridad cuando ya están esperando.

### Punto 6: Comparación entre el cálculo manual y el programa

Compare los horarios y tiempos de espera calculados manualmente con los resultados de `simulacion.js`.

| Mascota | Tipo | Inicio manual | Inicio del programa | Espera manual | Espera del programa |
|---|---|---:|---:|---:|---:|
| Toby | General | 08:00 | 08:00 | 0 min | 0 min |
| Luna | Urgencia | 08:20 | 08:20 | 10 min | 10 min |
| Kira | Urgencia | 08:40 | 08:40 | 15 min | 15 min |
| Rocky | Urgencia | 09:00 | 09:00 | 0 min | 0 min |
| Max | General | 09:20 | 09:20 | 75 min | 75 min |
| Simón | General | 09:40 | 09:40 | 80 min | 80 min |
| Nala | General | 10:00 | 10:00 | 80 min | 80 min |

Los resultados del programa coinciden con el cálculo manual, la simulación respeta las horas de llegada, atiende un turno cada 20 minutos y da prioridad a las urgencias, para hacer el calculo manual segui esa logica haciendo el calculo con el programa y por eso dan el mismo resultado.


# MiniReto 7: Deshacer y rehacer: la pila

### Punto 5: Traza de deshacer y rehacer

En las pilas, el primer elemento representa el tope. El historial muestra las atenciones que quedan registradas después de cada paso.

| Paso | Acción | Pila de deshacer (tope primero) | Pila de rehacer (tope primero) | Historial |
|---:|---|---|---|---|
| 1 | Agregar A | Agregar A | Vacía | A |
| 2 | Agregar B | Agregar B, Agregar A | Vacía | A, B |
| 3 | Eliminar A | Eliminar A, Agregar B, Agregar A | Vacía | B |
| 4 | Deshacer | Agregar B, Agregar A | Eliminar A | A, B |
| 5 | Deshacer | Agregar A | Agregar B, Eliminar A | A |
| 6 | Rehacer | Agregar B, Agregar A | Eliminar A | A, B |
| 7 | Agregar C | Agregar C, Agregar B, Agregar A | Vacía | A, B, C |
| 8 | Rehacer | Agregar C, Agregar B, Agregar A | Vacía | A, B, C |

En el paso 7, agregar C vacía la pila de rehacer. Por eso, en el paso 8 no hay ninguna acción disponible para rehacer y el historial se mantiene como A, B y C.

# MiniReto 8: Patitas V0.2: La recepcion completa 

### Punto 5: Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| Nodo | Enlace secuencial | Guarda una atención y la referencia al siguiente nodo. | Crear nodo: O(1). Acceder a sus propiedades: O(1). |
| ListaEnlazada | Secuencial | Guarda las atenciones de cada mascota en orden. | Agregar al inicio/final: O(1). Recorrer o buscar: O(n). Eliminar o insertar después de buscar por condición: O(n). Consultar tamaño: O(1). |
| Cola | FIFO | Conserva los turnos y los entrega en orden de llegada dentro de cada tipo. | Encolar: O(1). Desencolar: O(1). Ver el frente, consultar si está vacía y consultar tamaño: O(1). |
| Pila | LIFO | Guarda las acciones del editor para deshacerlas o rehacerlas. | Apilar: O(1). Desapilar: O(1). Ver el tope, consultar si está vacía y consultar tamaño: O(1). |
| Map de RegistroClinico | Asociativo por clave | Relaciona el nombre de cada mascota con su lista de atenciones. | Buscar, agregar u obtener una mascota: O(1) promedio. Buscar una atención dentro de su lista: O(n). |
| Recepcion | Prioridad y FIFO | Administra una cola para urgencias y otra para turnos generales. Llama primero a urgencias y conserva FIFO en cada cola. | Registrar llegada: O(1). Llamar al siguiente: O(1). |
| Editor | LIFO mediante dos pilas | Registra acciones sobre los historiales y permite deshacerlas y rehacerlas. | Agregar atención: O(1) promedio. Eliminar, deshacer o rehacer: O(n) en el peor caso, porque pueden buscar o insertar una atención en la lista enlazada. |


# Mini-reto 9: El catalogo  de servicio anidado

### Punto 2: Diseño de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios(categoria)` | La categoría no tiene subcategorías. Se cuentan sus servicios directos. | Llama a `contarServicios` para cada subcategoría. | Suma los servicios directos de la categoría y los resultados de sus subcategorías. |
| `listarCatalogo(categoria, nivel)` | La categoría no tiene subcategorías; se muestra y ya no se hacen más llamadas recursivas. | Llama a `listarCatalogo` para cada subcategoría, aumentando `nivel`. | Muestra primero la categoría y sus servicios con la sangría correspondiente; después muestra las subcategorías. |
| `profundidad(categoria)` | La categoría no tiene subcategorías; su profundidad es 1. | Llama a `profundidad` para cada subcategoría. | Toma la mayor profundidad de las subcategorías y le suma 1 por la categoría actual. |


### Punto 7: Traza de llamadas de `contarServicios`

La categoria “Cirugías” no tiene servicios directos. Sus subcategorías son “Esterilización”, con dos servicios, y “Limpieza dental”, con un servicio.

| Paso | Pila de llamadas (de abajo hacia arriba) | Acción y resultado |
|---:|---|---|
| 1 | `contarServicios("Cirugías")` | Empieza con 0 servicios directos y revisa sus subcategorías. |
| 2 | `contarServicios("Cirugías")` → `contarServicios("Esterilización")` | “Esterilización” cuenta sus dos servicios: Gata y Perra. No tiene subcategorías, así que devuelve 2. |
| 3 | `contarServicios("Cirugías")` | Recibe el 2 y lo suma a su total. Ahora lleva 2. |
| 4 | `contarServicios("Cirugías")` → `contarServicios("Limpieza dental")` | “Limpieza dental” cuenta su servicio “Con anestesia”. No tiene subcategorías, así que devuelve 1. |
| 5 | `contarServicios("Cirugías")` | Recibe el 1 y lo suma a su total. Ahora lleva 3. |
| 6 | Vacía | “Cirugías” termina y devuelve 3. |

El resultado de `contarServicios("Cirugías")` es **3 servicios**. Las llamadas a “Esterilización” y “Limpieza dental” se hacen una después de la otra: primero retorna 2 la primera subcategoría y luego se procesa la siguiente.

# MiniReto 10: Buscar en profundidad: Rutas y paquetes 

### Punto 6: Error de aplicar el descuento en cada llamada recursiva

Para el paquete de “Cirugías”, primero sumo los precios sin descuento:

- Esterilización: $280.000 + $350.000 = $630.000
- Limpieza dental: $150.000
- Total: $630.000 + $150.000 = $780.000

El descuento se aplica una sola vez al total:

$780.000 × 0,9 = $702.000

Un error sería descontar el 10 % en cada subcategoría y también en “Cirugías”:

- Esterilización: $630.000 × 0,9 = $567.000
- Limpieza dental: $150.000 × 0,9 = $135.000
- Subtotal con descuentos repetidos: $567.000 + $135.000 = $702.000
- Descuento repetido en “Cirugías”: $702.000 × 0,9 = $631.800

El resultado incorrecto seria $631.800, se aplica el descuento más de una vez, aunque el paquete solo debe recibir un descuento. Por eso `sumarPrecios` calcula primero el total sin descuentos y `precioPaquete` aplica el 10 % una sola vez al final.


# MiniReto 11: El historial, de forma recursiva

### Punto 2: Imprimir el historial al revés

La lista está enlazada desde la atención más antigua hasta la más reciente:

```text
cabeza → Vacunación → Control de peso → Limpieza dental → null
```

`imprimirAlReves()` avanza por los nodos hasta llegar a `null`. Cada llamada queda pendiente en la pila de llamadas de JavaScript. Cuando la función regresa, imprime el dato de cada nodo, desde el último hasta el primero.

| Paso | Llamada o regreso | Qué ocurre |
|---:|---|---|
| 1 | Llama con `Vacunación` | Guarda esa llamada y avanza al siguiente nodo. |
| 2 | Llama con `Control de peso` | Guarda esa llamada y avanza al siguiente nodo. |
| 3 | Llama con `Limpieza dental` | Guarda esa llamada y avanza al siguiente nodo. |
| 4 | Llama con `null` | Llega al caso base y empieza a regresar. |
| 5 | Regresa a `Limpieza dental` | Imprime Limpieza dental. |
| 6 | Regresa a `Control de peso` | Imprime Control de peso. |
| 7 | Regresa a `Vacunación` | Imprime Vacunación. |

La salida queda en orden inverso: primero la atención más reciente y al final la más antigua. No se crea un arreglo ni una pila explícita; JavaScript mantiene las llamadas pendientes en su propia pila de llamadas.

### Punto 4: Prueba con 100.000 atenciones

Creé una lista enlazada con 100.000 atenciones y ejecuté `tamanioRecursivo()`. La lista se creó correctamente, pero la recursión superó la capacidad de la pila de llamadas.

```text
Atenciones creadas: 100000
La recursión excedió la capacidad de la pila de llamadas.
Maximum call stack size exceeded
```

La función recursiva crea una llamada pendiente por cada nodo que visita. Por eso, su uso de memoria adicional crece como O(n). Con 100.000 nodos, se supera el límite de llamadas que JavaScript puede mantener y aparece el error `RangeError: Maximum call stack size exceeded`.

Una versión iterativa que recorre los nodos con un ciclo no acumula una llamada por nodo; usa O(1) memoria adicional.

### Punto 5: Complejidad de las operaciones iterativas y recursivas

`n` representa la cantidad de nodos de la lista. En las funciones recursivas, la memoria adicional corresponde a las llamadas que quedan pendientes en la pila de llamadas.

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---:|---:|---:|---:|
| Contar nodos recorriendo la lista | O(n) | O(1) | O(n) | O(n) |
| Sumar los costos | O(n) | O(1) | O(n) | O(n) |
| Buscar una atención | O(n) | O(n) | O(n) | O(n) |
| Imprimir el historial al revés | O(n) | O(n) | O(n) | O(n) |

La búsqueda iterativa actual usa `aArreglo()` antes de buscar, por eso crea un arreglo adicional de tamaño `n` y usa O(n) memoria. La búsqueda recursiva no crea ese arreglo, pero las llamadas pendientes ocupan O(n) memoria en la pila de llamadas.

Para imprimir el historial al revés, la versión iterativa necesitaría guardar los datos en un arreglo o una pila auxiliar. La versión recursiva evita crear esas estructuras, pero utiliza la pila de llamadas.

El método `obtenerTamanio()` que ya tiene la lista devuelve el contador guardado y por eso funciona en O(1) tiempo y O(1) memoria. La comparación de conteo de la tabla considera una versión iterativa que recorre los nodos para contarlos.


### Punto 6: Versiones oficiales del motor

| Operación | Versión que dejaría como oficial | Justificación |
|---|---|---|
| Consultar el tamaño | `obtenerTamanio()` | Devuelve el contador guardado en la lista en O(1), sin recorrer nodos ni usar llamadas recursivas. |
| Sumar los costos | Iterativa | Recorre los nodos en O(n) tiempo y usa O(1) memoria adicional. Evita acumular llamadas en la pila. |
| Buscar una atención | Iterativa | Evita el riesgo de desbordamiento de la versión recursiva. La búsqueda actual convierte la lista en un arreglo, así que usa O(n) memoria adicional. |
| Imprimir el historial al revés | Iterativa con una estructura auxiliar | Aunque la versión recursiva no crea una pila explícita, usa la pila de llamadas y puede desbordarse con listas largas. La versión iterativa necesitaría guardar temporalmente los nodos en un arreglo o una pila. |

Mantendría las versiones recursivas para practicar y comparar. Para el uso oficial del motor, elegiría las versiones iterativas para evitar el límite de profundidad de la pila de llamadas. Para consultar el tamaño usaría el contador que la lista ya mantiene.

# MiniReto 12

### Punto 5: Estructuras del motor y complejidades

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| `Nodo` | Secuencial: guarda un dato y una referencia al siguiente nodo. | Es la unidad que enlaza las atenciones de las listas. | Crear un nodo y acceder a sus propiedades: **O(1)**. |
| `ListaEnlazada` | Secuencial. | Guarda las atenciones en el historial de cada mascota. | Agregar al inicio: **O(1)**. Agregar al final con referencia a la cola: **O(1)**. Buscar o eliminar según una condición: **O(n)**. |
| `Cola` | FIFO: primero en entrar, primero en salir. | Organiza los turnos generales y de urgencia. | Encolar, desencolar y consultar el frente: **O(1)**. |
| `Pila` | LIFO: último en entrar, primero en salir. | Guarda las acciones que se pueden deshacer o rehacer. | Apilar, desapilar y consultar el tope: **O(1)**. |
| `Map` en `RegistroClinico` | Acceso por clave; no sigue FIFO ni LIFO. | Relaciona el nombre de cada mascota con su historial. | `has`, `set` y `get`: **O(1) promedio**. |
| Catálogo anidado | Jerárquico: contiene categorías y subcategorías. | Organiza los servicios y sus precios. | Recorrer, listar, buscar o sumar precios: **O(n)**, donde `n` es la cantidad de elementos recorridos. La memoria de la recursión depende de la profundidad del catálogo. |

La complejidad **O(n)** significa que el trabajo puede crecer con la cantidad de elementos que se recorren. En las operaciones de la lista, `n` es la cantidad de nodos; en el catálogo, es la cantidad de categorías y servicios visitados.


## Cierre del Día 3: resumen de los 12 mini-retos

Durante los tres días construí Patitas Motor paso a paso empece con nodos e historiales y terminé integrando las estructuras en una demostración completa. Tambien practique recursión en catálogos y listas enlazadas.

| Mini-reto | Problema trabajado | Estructura elegida | ¿Por qué la elegí? |
|---:|---|---|---|
| 1 | Crear atenciones enlazadas para una mascota. | `Nodo` | Cada nodo guarda una atención y una referencia al siguiente nodo. |
| 2 | Guardar varias atenciones en el historial. | `ListaEnlazada` | Permite conectar las atenciones en orden y agregar elementos al inicio o al final. |
| 3 | Buscar, insertar y eliminar atenciones. | `ListaEnlazada` | Sus enlaces permiten recorrer los nodos y modificar el historial. |
| 4 | Mantener los historiales de varias mascotas y generar reportes. | `Map` y `ListaEnlazada` | El `Map` relaciona cada mascota con su historial; la lista conserva sus atenciones. |
| 5 | Organizar los turnos de llegada. | `Cola` | El principio FIFO respeta el orden de llegada. |
| 6 | Dar prioridad a los turnos urgentes. | Dos `Cola` | Una cola guarda las urgencias y otra los turnos generales, para llamar primero a una urgencia cuando está disponible. |
| 7 | Deshacer y rehacer cambios en los historiales. | `Pila` | El principio LIFO permite revertir primero la acción más reciente. Se usan dos pilas: una para deshacer y otra para rehacer. |
| 8 | Integrar la recepción, los historiales, el catálogo y la corrección de errores. | `Cola`, `Pila` y `ListaEnlazada` | Cada estructura cumple una parte de la simulación: turnos, acciones reversibles e historiales. |README.md
| 9 | Recorrer el catálogo para contar, listar y calcular precios. | Catálogo anidado y recursión | La recursión permite procesar categorías que contienen otras categorías. |
| 10 | Buscar servicios, rutas y precios dentro del catálogo. | Catálogo anidado y recursión | La búsqueda recursiva puede avanzar por distintos niveles de categorías. |
| 11 | Aplicar operaciones recursivas a los historiales. | `ListaEnlazada` y recursión | Los nodos enlazados permiten resolver operaciones avanzando desde un nodo al siguiente. |
| 12 | Mostrar el motor completo funcionando. | `Cola`, `Pila`, `ListaEnlazada` y catálogo anidado | La demostración reúne las estructuras practicadas para simular la mañana de la clínica. |

### Reflexión final

Elegi cada estructura pensando en cómo se comporta la información. Usé colas para respetar el orden de los turnos, pilas para deshacer y rehacer las acciones más recientes, y listas enlazadas para conectar las atenciones de cada mascota. Para relacionar mascotas con historiales usé un `Map`, y para recorrer las categorías del catálogo practiqué recursión.

La integración me ayudó a entender que un mismo programa puede combinar varias estructuras, cada una con una responsabilidad distinta.