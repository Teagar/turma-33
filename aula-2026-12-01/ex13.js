/*
 * Exercício 13 — Nota Fiscal da Padaria
 * Nível 2 — Básico
 *
 * Enunciado:
 * Com forEach, mostre cada item da compra no formato "quantidade x produto = R$ subtotal"
 * e, no final, o total da compra.
 *
 * Saída esperada:
 *   10x Pão francês = R$ 10
 *   1x Manteiga = R$ 12
 *   2x Leite = R$ 10
 *   Total: R$ 32
 *
 * Restrições:
 * - Não use índice: cada item do forEach já é um objeto com tudo que você precisa.
 * - Dica: o total é um let criado FORA do forEach.
 */

const compras = [
  { produto: "Pão francês", valor: 1,  quantidade: 10 },
  { produto: "Manteiga",    valor: 12, quantidade: 1  },
  { produto: "Leite",       valor: 5,  quantidade: 2  },
];

