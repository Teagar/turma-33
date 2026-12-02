/*
 * Gabarito — Exercício 02: Ponto ou Colchetes?
 * Nível 1 — Iniciante
 */

const aluno = { nome: "Ana", curso: "JavaScript", turma: 33 };

console.log(aluno.nome);     // Ana         → com ponto
console.log(aluno["curso"]); // JavaScript  → com colchetes e o nome entre aspas

console.log(`${aluno.nome} estuda ${aluno.curso} na turma ${aluno.turma}`);
// Ana estuda JavaScript na turma 33

console.log(typeof aluno);       // object
console.log(typeof aluno.nome);  // string
console.log(typeof aluno.turma); // number
