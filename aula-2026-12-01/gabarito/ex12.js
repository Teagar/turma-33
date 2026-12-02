/*
 * Gabarito — Exercício 12: Caça ao Erro: O map que Devolve undefined
 * Nível 2 — Básico
 */

const alunos = [
  { nome: "Ana",   nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carla", nota: 7 },
];

// Por que deu [ undefined, undefined, undefined ]?
// A arrow function está COM chaves e SEM return. Ela "olha" o aluno.nome mas não
// devolve nada, e uma função sem return devolve undefined. O map guarda o que o
// callback devolve: 3 alunos → 3 undefined.

// Forma 1: sem chaves (retorno implícito)
const nomes1 = alunos.map((aluno) => aluno.nome);
console.log(nomes1); // [ 'Ana', 'Bruno', 'Carla' ]

// Forma 2: com chaves e com return
const nomes2 = alunos.map((aluno) => {
  return aluno.nome;
});
console.log(nomes2); // [ 'Ana', 'Bruno', 'Carla' ]
