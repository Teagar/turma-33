/*
 * Gabarito — Exercício 07: Boletim da Turma
 * Nível 2 — Básico
 */

const notas = [7.5, 3, 9, 6, 10, 4.5, 8];

// 1. Aprovadas (7 ou mais) e recuperação (abaixo de 7)
const aprovadas = notas.filter((nota) => nota >= 7);
const recuperacao = notas.filter((nota) => nota < 7);
console.log(aprovadas);   // [ 7.5, 9, 10, 8 ]
console.log(recuperacao); // [ 3, 6, 4.5 ]

// 2. Quantos aprovados, de quantos alunos
console.log(`Aprovados: ${aprovadas.length} de ${notas.length} alunos`); // 4 de 7

// 3. A primeira nota 10
console.log(notas.find((nota) => nota === 10)); // 10

// 4. A primeira nota abaixo de 4
console.log(notas.find((nota) => nota < 4)); // 3

// 5. Alguém tirou 0?
console.log(notas.find((nota) => nota === 0)); // undefined
// Deu undefined porque nenhuma nota passou no teste: ninguém tirou 0.
