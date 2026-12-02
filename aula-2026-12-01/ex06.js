/*
 * Exercício 06 — Caça ao Erro: Propriedade de undefined
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * O código abaixo procura uma pizza no cardápio e quebra com:
 *   TypeError: Cannot read properties of undefined (reading 'preco')
 * 1. Rode o arquivo e veja o erro.
 * 2. Explique, num comentário, POR QUE deu erro.
 * 3. Corrija com um if: se o find não achar, mostre "Pizza não está no cardápio";
 *    se achar, mostre o preço.
 * 4. Faça o mesmo para a "Batata", que existe no cardápio.
 *
 * Saída esperada (depois de corrigir):
 *   Pizza não está no cardápio
 *   Batata custa R$ 12
 *
 * Dica: o que o find devolve quando ninguém passa no teste?
 */

const cardapio = [
  { nome: "Hambúrguer", preco: 20 },
  { nome: "Batata",     preco: 12 },
];

const pizza = cardapio.find((item) => item.nome === "Pizza");
console.log(pizza.preco);

// Por que deu erro?

