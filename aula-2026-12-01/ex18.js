/*
 * Exercício 18 — Controle de Estoque
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * a) Mostre os itens que estão ACABANDO: têm mais de 0 e menos de 5 unidades.
 *    Formato: "Repor: Nome (só quantidade)".
 * b) Com find, mostre o PRIMEIRO item esgotado (quantidade 0).
 * c) Mostre um array com os nomes de TODOS os esgotados e quantos são.
 *
 * Saída esperada:
 *   Repor: Lápis (só 3)
 *   Repor: Caneta (só 4)
 *   Primeiro esgotado: Borracha
 *   [ 'Borracha', 'Régua' ]
 *   Esgotados: 2
 *
 * Dica: no item a, dá para encadear dois filter, um para cada condição.
 */

const estoque = [
  { nome: "Caderno",  quantidade: 12 },
  { nome: "Lápis",    quantidade: 3  },
  { nome: "Borracha", quantidade: 0  },
  { nome: "Caneta",   quantidade: 4  },
  { nome: "Régua",    quantidade: 0  },
];

