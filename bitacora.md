# Bitacora - Historial de Lola - Reto 1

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


# MiniReto 2 

Punto 1: dibujos antes de programar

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

Verifique que mis funciones addAtTheBeginning y addAtTheEnd cumplieran con la complejidad O(1) ya que si se ve en las funciones las posiciones y los enlaces de cada nodo lo hago directamente con lo que se pide, un ejemplo con la funcion addTheBeginning cuando agrego un nuevo nodo en una lista que ya tiene nodos enlazo primero a mi nuevo nodo el siguiente nodo va a ser el que estaba en la cabeza y a mi nuevo nodo lo pongo directamente en la cabeza asi que la funcion no tiene  que ir uno por uno verificando que eso ya seria un complejidad O(n).