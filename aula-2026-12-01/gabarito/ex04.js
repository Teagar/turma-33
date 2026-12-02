/*
 * Gabarito — Exercício 04: A Média do Aluno
 * Nível 1 — Iniciante
 */

const aluno = { nome: "Bruno", nota1: 7, nota2: 8 };

console.log(`Média de ${aluno.nome}: ${(aluno.nota1 + aluno.nota2) / 2}`);
// Média de Bruno: 7.5

aluno.nota2 = 10;

// A conta precisa ser feita DE NOVO, depois de mudar a nota:
console.log(`Média de ${aluno.nome}: ${(aluno.nota1 + aluno.nota2) / 2}`);
// Média de Bruno: 8.5

// Os parênteses em (nota1 + nota2) são obrigatórios: sem eles, a divisão
// acontece primeiro e o resultado seria 7 + 8 / 2 = 11.
