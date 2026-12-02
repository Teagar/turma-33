/*
 * Exercício 16 — De Arrays Paralelos para Objetos
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Abaixo estão os arrays paralelos do ex10 da aula de 24/11.
 * 1. Com map (usando o item e o índice), crie o array compras, em que cada item é um
 *    objeto { produto, valor, quantidade }.
 * 2. Mostre o segundo objeto do array compras.
 * 3. Mostre a nota fiscal usando SÓ o array compras (sem os arrays paralelos).
 *
 * Saída esperada:
 *   { produto: 'Leite', valor: 4, quantidade: 3 }
 *   2x Arroz = R$ 50
 *   3x Leite = R$ 12
 *   1x Café = R$ 25
 *   Total: R$ 87
 *
 * Dica: para o callback do map devolver um objeto, use chaves e return:
 *   (nome, indice) => {
 *     return { produto: nome, valor: ..., quantidade: ... };
 *   }
 */

const nomes       = ["Arroz", "Leite", "Café"];
const precos      = [25, 4, 25];
const quantidades = [2, 3, 1];

