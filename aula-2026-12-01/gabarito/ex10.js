/*
 * Gabarito — Exercício 10: Os Aprovados (filter)
 * Nível 2 — Básico
 */

const alunos = [
  { nome: "Ana",    nota: 8   },
  { nome: "Bruno",  nota: 5   },
  { nome: "Carla",  nota: 7   },
  { nome: "Rafael", nota: 6.5 },
  { nome: "Bia",    nota: 9.5 },
];

const aprovados = alunos.filter((aluno) => aluno.nota >= 7);

console.log(`Aprovados: ${aprovados.length}`); // Aprovados: 3
aprovados.forEach((aluno) => console.log(`${aluno.nome}: ${aluno.nota}`));
// Ana: 8
// Carla: 7
// Bia: 9.5

// A Carla entra porque a regra é "maior ou igual" (>=) a 7.
// O filter devolveu os OBJETOS inteiros; por isso dá para usar aluno.nome e aluno.nota.
