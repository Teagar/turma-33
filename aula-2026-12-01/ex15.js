/*
 * Exercício 15 — Aprovados em Uma Linha
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * 1. Encadeie filter e map para pegar só os NOMES dos alunos com nota maior ou igual a 7.
 * 2. Com forEach, monte um texto com esses nomes separados por vírgula e mostre.
 *
 * Saída esperada:
 *   Aprovados: Ana, Carla, Bia
 *
 * Restrições:
 * - Não use join (ainda não vimos).
 * - Não pode sobrar vírgula no fim nem no começo.
 * - Dica: comece com let texto = "Aprovados: "; e use o índice do forEach para saber
 *   se é o primeiro nome (o primeiro entra sem vírgula).
 */

const alunos = [
  { nome: "Ana",    nota: 8   },
  { nome: "Bruno",  nota: 5   },
  { nome: "Carla",  nota: 7   },
  { nome: "Rafael", nota: 6.5 },
  { nome: "Bia",    nota: 9.5 },
];

