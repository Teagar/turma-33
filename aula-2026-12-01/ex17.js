/*
 * Exercício 17 — A Comanda com Pizza
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * O pedido só tem o nome e a quantidade. O preço está no cardápio.
 * Para cada linha do pedido:
 * - use find para achar o produto no cardápio;
 * - se NÃO achar, mostre "Nome: não tem no cardápio";
 * - se achar, mostre "quantidade x Nome = R$ subtotal" e some no total.
 * No final, mostre o total.
 *
 * Saída esperada:
 *   2x Hambúrguer = R$ 40
 *   Pizza: não tem no cardápio
 *   2x Refrigerante = R$ 12
 *   Total: R$ 52
 *
 * Dica: é a comanda da aula (forEach + find), mais o if do exercício 06.
 */

const cardapio = [
  { nome: "Hambúrguer",   preco: 20 },
  { nome: "Batata frita", preco: 12 },
  { nome: "Refrigerante", preco: 6  },
];

const pedido = [
  { nome: "Hambúrguer",   quantidade: 2 },
  { nome: "Pizza",        quantidade: 1 },
  { nome: "Refrigerante", quantidade: 2 },
];

