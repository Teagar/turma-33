/*
 * Gabarito — Exercício 13: Nota Fiscal da Padaria
 * Nível 2 — Básico
 */

const compras = [
  { produto: "Pão francês", valor: 1,  quantidade: 10 },
  { produto: "Manteiga",    valor: 12, quantidade: 1  },
  { produto: "Leite",       valor: 5,  quantidade: 2  },
];

let total = 0;

compras.forEach((item) => {
  const subtotal = item.valor * item.quantidade;
  console.log(`${item.quantidade}x ${item.produto} = R$ ${subtotal}`);
  total += subtotal;
});

console.log(`Total: R$ ${total}`);
// 10x Pão francês = R$ 10
// 1x Manteiga = R$ 12
// 2x Leite = R$ 10
// Total: R$ 32
