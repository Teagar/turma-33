/*
 * Gabarito — Exercício 11: Achar pelo Código (find)
 * Nível 2 — Básico
 */

const produtos = [
  { codigo: 101, nome: "Arroz",    preco: 25 },
  { codigo: 102, nome: "Feijão",   preco: 8  },
  { codigo: 103, nome: "Macarrão", preco: 6  },
];

const achado = produtos.find((produto) => produto.codigo === 102);
console.log(`Código ${achado.codigo}: ${achado.nome} - R$ ${achado.preco}`);
// Código 102: Feijão - R$ 8

const naoExiste = produtos.find((produto) => produto.codigo === 999);
console.log(naoExiste); // undefined
// Nenhum produto tem o código 999: ninguém passou no teste do find,
// então ele devolve undefined.
