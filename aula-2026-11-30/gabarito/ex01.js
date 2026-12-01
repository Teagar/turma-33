/*
 * Gabarito — Exercício 01: Só os Pares
 * Nível 1 — Iniciante
 */

const numeros = [3, 10, 7, 22, 15, 8];

// O resto da divisão por 2 é 0? Então é par: passa no teste.
const pares = numeros.filter((numero) => numero % 2 === 0);

console.log(pares);   // [ 10, 22, 8 ]
console.log(numeros); // [ 3, 10, 7, 22, 15, 8 ] (o original não muda)
