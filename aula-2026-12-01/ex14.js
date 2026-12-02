/*
 * Exercício 14 — Encadeando na Lanchonete
 * Nível 2 — Básico
 *
 * Enunciado:
 * a) Encadeie filter e map para criar um array só com os NOMES das bebidas.
 * b) Encadeie filter e map para criar um array com os nomes dos itens que custam
 *    MENOS de 7 reais.
 * c) Encadeie TRÊS métodos (filter, map e forEach) para mostrar os salgados no
 *    formato "Nome - R$ preço", um por linha.
 *
 * Saída esperada:
 *   [ 'Suco de laranja', 'Refrigerante', 'Água' ]
 *   [ 'Refrigerante', 'Água' ]
 *   Pastel - R$ 9
 *   Coxinha - R$ 7
 *
 * Dica: quebre a linha antes de cada ponto para ficar fácil de ler.
 */

const lanchonete = [
  { nome: "Suco de laranja", preco: 8, categoria: "bebida"  },
  { nome: "Pastel",          preco: 9, categoria: "salgado" },
  { nome: "Refrigerante",    preco: 6, categoria: "bebida"  },
  { nome: "Coxinha",         preco: 7, categoria: "salgado" },
  { nome: "Água",            preco: 3, categoria: "bebida"  },
];

