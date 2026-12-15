/*
 * Gabarito — Exercício 04: O Balcão da Papelaria (Read de um item só)
 * Nível 2 — Básico
 */

const produtos = [
  { codigo: 1, nome: "Caderno",   preco: 15 },
  { codigo: 2, nome: "Caneta",    preco: 3  },
  { codigo: 3, nome: "Mochila",   preco: 90 },
  { codigo: 4, nome: "Borracha",  preco: 2  },
];

function buscar(codigo) {
  return produtos.find((produto) => produto.codigo === codigo);
}

function mostrar(codigo) {
  const produto = buscar(codigo);
  if (produto === undefined) {
    console.log(`Código ${codigo}: produto não encontrado`);
    return;
  }
  console.log(`Código ${codigo}: ${produto.nome} - R$ ${produto.preco}`);
}

mostrar(3);
mostrar(1);
mostrar(99);
console.log(buscar(2));
console.log(buscar(50));
