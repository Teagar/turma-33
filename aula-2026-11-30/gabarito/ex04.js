/*
 * Gabarito — Exercício 04: filter × find
 * Nível 1 — Iniciante
 */

const temperaturas = [18, 22, 35, 27, 31];

// Previsões:
// a) filter > 30 → [ 35, 31 ]  (todos que passam, num array)
// b) find > 30   → 35          (só o primeiro que passa)
// c) filter > 40 → []          (ninguém passou: array vazio)
// d) find > 40   → undefined   (ninguém passou: não tem item para devolver)

console.log(temperaturas.filter((temperatura) => temperatura > 30)); // [ 35, 31 ]
console.log(temperaturas.find((temperatura) => temperatura > 30));   // 35
console.log(temperaturas.filter((temperatura) => temperatura > 40)); // []
console.log(temperaturas.find((temperatura) => temperatura > 40));   // undefined

// O filter devolve SEMPRE um array (às vezes vazio).
// O find devolve UM item, ou undefined se ninguém passar no teste.
