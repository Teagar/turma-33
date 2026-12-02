/*
 * Gabarito — Exercício 05: A Mensagem que Não Mudou
 * Nível 1 — Iniciante
 */

const lanche = { nome: "X-Salada", preco: 18 };

let aviso = `${lanche.nome} custa R$ ${lanche.preco}`;
lanche.preco = 22;
console.log(aviso); // X-Salada custa R$ 18

// Por que continuou 18?
// A template string é montada na hora em que a linha é executada. Quando o aviso
// foi criado, o preço era 18, e a variável guardou o TEXTO PRONTO
// "X-Salada custa R$ 18". Ela não guarda a "fórmula": mudar lanche.preco
// depois não muda um texto que já foi montado.

// Correção: montar o aviso de novo, DEPOIS de mudar o preço
aviso = `${lanche.nome} custa R$ ${lanche.preco}`;
console.log(aviso); // X-Salada custa R$ 22
