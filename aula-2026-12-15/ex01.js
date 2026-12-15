/*
 * Exercício 01 — A Agenda de Contatos (Read)
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * Crie a função listar(lista), que recebe um array de contatos e mostra
 * cada contato numerado, no formato "1. Nome - telefone (cidade)".
 * No final, mostre o total de contatos.
 * Se o array estiver vazio, mostre só "Nenhum contato cadastrado".
 *
 * Saída esperada:
 *   1. Ana - (11) 91234-5678 (São Paulo)
 *   2. Bruno - (21) 99876-5432 (Rio de Janeiro)
 *   3. Carla - (31) 98765-4321 (Belo Horizonte)
 *   Total: 3 contatos
 *   Nenhum contato cadastrado
 *
 * Restrições:
 * - Use forEach com o índice para numerar (o índice começa em 0!).
 * - O total vem do length do array, não de um contador.
 * - Dica: o caso vazio é um if no começo da função, com return.
 */

const contatos = [
  { nome: "Ana",   telefone: "(11) 91234-5678", cidade: "São Paulo" },
  { nome: "Bruno", telefone: "(21) 99876-5432", cidade: "Rio de Janeiro" },
  { nome: "Carla", telefone: "(31) 98765-4321", cidade: "Belo Horizonte" },
];

// Crie a função listar aqui


listar(contatos);
listar([]);
