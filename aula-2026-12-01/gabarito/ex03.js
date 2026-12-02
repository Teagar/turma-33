/*
 * Gabarito — Exercício 03: Alterar, Criar e o undefined
 * Nível 1 — Iniciante
 */

const jogo = { nome: "Dominó", jogadores: 2 };

jogo.jogadores = 4;          // jogadores já existia: foi ALTERADA
jogo.duracao = "30 minutos"; // duracao não existia: foi CRIADA
console.log(jogo); // { nome: 'Dominó', jogadores: 4, duracao: '30 minutos' }

console.log(jogo.preco); // undefined
// O objeto jogo não tem a propriedade preco. Ler uma propriedade que não existe
// não dá erro: o JavaScript devolve undefined ("não definido").
