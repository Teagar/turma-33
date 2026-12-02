/*
 * Gabarito — Exercício 18: Controle de Estoque
 * Nível 3 — Intermediário
 */

const estoque = [
  { nome: "Caderno",  quantidade: 12 },
  { nome: "Lápis",    quantidade: 3  },
  { nome: "Borracha", quantidade: 0  },
  { nome: "Caneta",   quantidade: 4  },
  { nome: "Régua",    quantidade: 0  },
];

// a) Acabando: tem pelo menos 1, mas menos de 5 (dois filter encadeados)
estoque
  .filter((item) => item.quantidade > 0)
  .filter((item) => item.quantidade < 5)
  .forEach((item) => console.log(`Repor: ${item.nome} (só ${item.quantidade})`));
// Repor: Lápis (só 3)
// Repor: Caneta (só 4)

// b) O primeiro item esgotado
const primeiroEsgotado = estoque.find((item) => item.quantidade === 0);
console.log(`Primeiro esgotado: ${primeiroEsgotado.nome}`); // Primeiro esgotado: Borracha

// c) Todos os esgotados e quantos são
const esgotados = estoque
  .filter((item) => item.quantidade === 0)
  .map((item) => item.nome);
console.log(esgotados);                          // [ 'Borracha', 'Régua' ]
console.log(`Esgotados: ${esgotados.length}`);   // Esgotados: 2
