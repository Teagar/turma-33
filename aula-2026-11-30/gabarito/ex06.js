/*
 * Gabarito — Exercício 06: Vitrine de Promoções
 * Nível 2 — Básico
 */

const precos = [12, 45, 8, 60, 30, 22];

// 1. filter: só os preços de até R$ 25
const promocao = precos.filter((preco) => preco <= 25);
console.log(promocao); // [ 12, 8, 22 ]

// 2. map: transforma cada preço em uma etiqueta
const etiquetas = promocao.map((preco) => `R$ ${preco}`);
console.log(etiquetas); // [ 'R$ 12', 'R$ 8', 'R$ 22' ]

// 3. forEach: mostra a vitrine numerada a partir de 1
etiquetas.forEach((etiqueta, indice) => console.log(`${indice + 1}. ${etiqueta}`));
