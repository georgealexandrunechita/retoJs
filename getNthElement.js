// EJERCICIO 2. getNthElement
/* Escribe una función llamada getNthElement.

Dado un array y un entero, getNthElement devuelve el valor según el entero dado, dentro del array dado.

Notas:

Si el array tiene una longitud de 0, debería devolver' undefined'.

Ejemplo de entrada: */

function getNthElement(array, n) {
  return array[n];
}

const output = getNthElement([1, 3, 5], 1);
console.log(output); // --> 3
