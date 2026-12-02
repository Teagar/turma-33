/*
 * Exercício 20 — O Carrinho com Subtotais
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * a) Com map, crie o array subtotais, em que cada item é um objeto
 *    { nome, subtotal } (subtotal = preço × quantidade). Mostre cada um com forEach.
 * b) Some os subtotais e mostre o total.
 * c) Mostre um array com os nomes dos itens com subtotal MAIOR que 80.
 * d) Mostre o segundo item do carrinho original, para conferir que ele não mudou.
 *
 * Saída esperada:
 *   Tênis: R$ 200
 *   Meia: R$ 60
 *   Boné: R$ 90
 *   Total: R$ 350
 *   [ 'Tênis', 'Boné' ]
 *   { nome: 'Meia', preco: 15, quantidade: 4 }
 *
 * Dica: veja a dica do exercício 16 para o map devolver um objeto.
 */

const carrinho = [
  { nome: "Tênis", preco: 200, quantidade: 1 },
  { nome: "Meia",  preco: 15,  quantidade: 4 },
  { nome: "Boné",  preco: 45,  quantidade: 2 },
];

