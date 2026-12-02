/*
 * Gabarito — Exercício 07: Array de Objetos: Meus Amigos
 * Nível 1 — Iniciante
 */

const amigos = [
  { nome: "Carla",  idade: 19 },
  { nome: "Rafael", idade: 23 },
  { nome: "Bia",    idade: 17 },
];

console.log(amigos[0]);       // { nome: 'Carla', idade: 19 } → o objeto inteiro
console.log(amigos[1].nome);  // Rafael → primeiro o índice, depois o ponto
console.log(amigos[2].idade); // 17
console.log(`Amigos cadastrados: ${amigos.length}`); // Amigos cadastrados: 3
