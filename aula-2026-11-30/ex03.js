/*
 * Exercício 03 — Caça ao Erro: O filter que Devolve []
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * O código abaixo deveria guardar em caros os preços maiores que 20,
 * mas o resultado é um array vazio.
 * 1. Rode o arquivo (node aula-2026-11-30/ex03.js) e veja a saída.
 * 2. Escreva, em um comentário, POR QUE o resultado é [].
 * 3. Corrija de DUAS formas:
 *    a) tirando as chaves da arrow function;
 *    b) mantendo as chaves.
 *
 * Saída esperada (depois de corrigir, uma linha para cada forma):
 *   [ 25, 40 ]
 *   [ 25, 40 ]
 *
 * Restrições:
 * - Continue usando filter.
 * - Dica: lembre do aquecimento da aula de 24/11 (arrow com e sem chaves).
 */

const precos = [10, 25, 8, 40, 15];

const caros = precos.filter((preco) => { preco > 20; });
console.log(caros);

// Escreva aqui por que deu []:

