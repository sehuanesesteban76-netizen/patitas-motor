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