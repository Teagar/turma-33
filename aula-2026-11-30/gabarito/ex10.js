/*
 * Gabarito — Exercício 10: Construindo o achar na Mão
 * Nível 3 — Intermediário
 */

const precos = [10, 25, 8, 40, 15];

function achar(lista, teste) {
  for (let i = 0; i < lista.length; i++) {
    let item = lista[i];
    if (teste(item)) {
      return item; // achou o primeiro: devolve e a função para aqui
    }
  }
  return undefined; // o for terminou e ninguém passou no teste
}

console.log(achar(precos, (preco) => preco > 20));  // 25
console.log(achar(precos, (preco) => preco < 10));  // 8
console.log(achar(precos, (preco) => preco > 100)); // undefined

// Com o find pronto: mesmo resultado do primeiro teste
console.log(precos.find((preco) => preco > 20));    // 25

// Por que o achar devolve 25 e não 40?
// O return dentro do for encerra a função na hora. Quando o 25 passa no teste,
// a função devolve o 25 e nem chega a olhar o 40, igual ao find.
