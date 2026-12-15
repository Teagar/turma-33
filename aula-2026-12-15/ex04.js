/*
 * Exercício 04 — O Balcão da Papelaria (Read de um item só)
 * Nível 2 — Básico
 *
 * Enunciado:
 * Crie duas funções:
 * - buscar(codigo): DEVOLVE (return) o produto que tem aquele código;
 * - mostrar(codigo): usa o buscar e mostra "Código N: nome - R$ preço".
 *   Se o produto não existir, mostra "Código N: produto não encontrado".
 *
 * Saída esperada:
 *   Código 3: Mochila - R$ 90
 *   Código 1: Caderno - R$ 15
 *   Código 99: produto não encontrado
 *   { codigo: 2, nome: 'Caneta', preco: 3 }
 *   undefined
 *
 * Restrições:
 * - Use find dentro do buscar.
 * - O buscar não tem console.log: quem mostra é o mostrar.
 * - Repare nas duas últimas linhas da saída: o que o find devolve quando não acha?
 */

const produtos = [
  { codigo: 1, nome: "Caderno",  preco: 15 },
  { codigo: 2, nome: "Caneta",   preco: 3  },
  { codigo: 3, nome: "Mochila",  preco: 90 },
  { codigo: 4, nome: "Borracha", preco: 2  },
];

// Crie as funções buscar e mostrar aqui


mostrar(3);
mostrar(1);
mostrar(99);
console.log(buscar(2));
console.log(buscar(50));
