/*
 * Exercício 10 — Construindo o achar na Mão
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Agora é a vez do find. Crie uma função chamada achar que receba
 * lista (um array) e teste (callback) e devolva o PRIMEIRO item que passar
 * no teste, ou undefined se nenhum passar.
 * 1. Dentro dela, com um for, percorra a lista.
 * 2. Se teste(item) der true, devolva o item com return.
 * 3. Depois do for (ninguém passou no teste), devolva undefined.
 * 4. Teste com o array precos abaixo:
 *    a) o primeiro preço maior que 20;
 *    b) o primeiro preço menor que 10;
 *    c) o primeiro preço maior que 100.
 * 5. Faça o item (a) de novo usando o find pronto, para comparar.
 * 6. Explique num comentário: por que o (a) devolve 25 e não 40?
 *
 * Saída esperada:
 *   25
 *   8
 *   undefined
 *   25
 *
 * Restrições:
 * - Na função achar, não use find nem filter.
 * - Dica: o return encerra a função na hora, mesmo dentro do for.
 */

const precos = [10, 25, 8, 40, 15];

// Escreva seu código abaixo:
