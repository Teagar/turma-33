/*
 * Gabarito — Exercício 02: O Primeiro Acima de 15
 * Nível 1 — Iniciante
 */

const numeros = [12, 5, 30, 18];

// O 30 e o 18 passam no teste, mas o find para no PRIMEIRO que achar.
const primeiro = numeros.find((numero) => numero > 15);
console.log(primeiro); // 30

// Com filter, vêm todos os que passam, dentro de um array:
const todos = numeros.filter((numero) => numero > 15);
console.log(todos); // [ 30, 18 ]
