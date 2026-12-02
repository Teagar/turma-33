/*
 * Gabarito — Exercício 20: O Carrinho com Subtotais
 * Nível 3 — Intermediário
 */

const carrinho = [
  { nome: "Tênis", preco: 200, quantidade: 1 },
  { nome: "Meia",  preco: 15,  quantidade: 4 },
  { nome: "Boné",  preco: 45,  quantidade: 2 },
];

// a) Um array NOVO de objetos, cada um com o nome e o subtotal
const subtotais = carrinho.map((item) => {
  return { nome: item.nome, subtotal: item.preco * item.quantidade };
});
subtotais.forEach((item) => console.log(`${item.nome}: R$ ${item.subtotal}`));
// Tênis: R$ 200
// Meia: R$ 60
// Boné: R$ 90

// b) O total, somando os subtotais
let total = 0;
subtotais.forEach((item) => {
  total += item.subtotal;
});
console.log(`Total: R$ ${total}`); // Total: R$ 350

// c) Nomes dos itens com subtotal maior que 80
const maisCaros = subtotais
  .filter((item) => item.subtotal > 80)
  .map((item) => item.nome);
console.log(maisCaros); // [ 'Tênis', 'Boné' ]

// O carrinho original continua igual: o map criou um array novo.
console.log(carrinho[1]); // { nome: 'Meia', preco: 15, quantidade: 4 }
