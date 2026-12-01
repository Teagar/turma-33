/*
 * Gabarito — Exercício 03: Caça ao Erro: O filter que Devolve []
 * Nível 1 — Iniciante
 */

const precos = [10, 25, 8, 40, 15];

// Por que deu []?
// A arrow function está COM chaves e SEM return. Ela faz a comparação
// preco > 20, mas não devolve nada: devolve undefined. O filter entende
// undefined como "não passou no teste", então nenhum preço entra no array novo.

// Forma 1: sem chaves (retorno implícito)
const caros1 = precos.filter((preco) => preco > 20);
console.log(caros1); // [ 25, 40 ]

// Forma 2: com chaves e com return
const caros2 = precos.filter((preco) => {
  return preco > 20;
});
console.log(caros2); // [ 25, 40 ]
