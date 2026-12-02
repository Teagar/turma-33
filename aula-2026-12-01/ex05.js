/*
 * Exercício 05 — A Mensagem que Não Mudou
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * 1. ANTES de rodar, escreva num comentário o que você acha que vai aparecer.
 * 2. Rode o arquivo (node aula-2026-12-01/ex05.js). O preço mudou para 22,
 *    mas o aviso continua dizendo 18. Explique, num comentário, POR QUÊ.
 * 3. Corrija para que, no fim, apareça o aviso com o preço novo.
 *
 * Saída esperada (depois de corrigir):
 *   X-Salada custa R$ 18
 *   X-Salada custa R$ 22
 *
 * Dica: lembre da variável mensagemFinal na resolução do exercício do filme.
 */

const lanche = { nome: "X-Salada", preco: 18 };

let aviso = `${lanche.nome} custa R$ ${lanche.preco}`;
lanche.preco = 22;
console.log(aviso);

// Minha previsão:

// Por que continuou 18?

