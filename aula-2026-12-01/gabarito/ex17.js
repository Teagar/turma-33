/*
 * Gabarito — Exercício 17: A Comanda com Pizza
 * Nível 3 — Intermediário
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

let total = 0;

pedido.forEach((linha) => {
  const item = cardapio.find((produto) => produto.nome === linha.nome);

  if (item === undefined) {
    console.log(`${linha.nome}: não tem no cardápio`);
  } else {
    const subtotal = item.preco * linha.quantidade;
    console.log(`${linha.quantidade}x ${linha.nome} = R$ ${subtotal}`);
    total += subtotal;
  }
});

console.log(`Total: R$ ${total}`);
// 2x Hambúrguer = R$ 40
// Pizza: não tem no cardápio
// 2x Refrigerante = R$ 12
// Total: R$ 52
