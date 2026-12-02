/*
 * Gabarito — Exercício 15: Aprovados em Uma Linha
 * Nível 3 — Intermediário
 */

const alunos = [
  { nome: "Ana",    nota: 8   },
  { nome: "Bruno",  nota: 5   },
  { nome: "Carla",  nota: 7   },
  { nome: "Rafael", nota: 6.5 },
  { nome: "Bia",    nota: 9.5 },
];

const nomesAprovados = alunos
  .filter((aluno) => aluno.nota >= 7)
  .map((aluno) => aluno.nome);

let texto = "Aprovados: ";

nomesAprovados.forEach((nome, indice) => {
  if (indice === 0) {
    texto += nome;          // o primeiro entra sem vírgula
  } else {
    texto += `, ${nome}`;   // os outros entram com ", " antes
  }
});

console.log(texto); // Aprovados: Ana, Carla, Bia
