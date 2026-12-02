/*
 * Gabarito — Exercício 14: Encadeando na Lanchonete
 * Nível 2 — Básico
 */

const lanchonete = [
  { nome: "Suco de laranja", preco: 8, categoria: "bebida"  },
  { nome: "Pastel",          preco: 9, categoria: "salgado" },
  { nome: "Refrigerante",    preco: 6, categoria: "bebida"  },
  { nome: "Coxinha",         preco: 7, categoria: "salgado" },
  { nome: "Água",            preco: 3, categoria: "bebida"  },
];

// a) Só os nomes das bebidas
const bebidas = lanchonete
  .filter((item) => item.categoria === "bebida")
  .map((item) => item.nome);
console.log(bebidas); // [ 'Suco de laranja', 'Refrigerante', 'Água' ]

// b) Nomes dos itens que custam MENOS de 7 reais
const baratos = lanchonete
  .filter((item) => item.preco < 7)
  .map((item) => item.nome);
console.log(baratos); // [ 'Refrigerante', 'Água' ]

// c) Três métodos encadeados: filter → map → forEach
lanchonete
  .filter((item) => item.categoria === "salgado")
  .map((item) => `${item.nome} - R$ ${item.preco}`)
  .forEach((linha) => console.log(linha));
// Pastel - R$ 9
// Coxinha - R$ 7
