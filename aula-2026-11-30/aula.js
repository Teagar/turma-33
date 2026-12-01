// =====================================================================
// Aula de 30/11/2026 — filter e find: mais métodos de array que recebem callback
// Todo o código mostrado em aula, na ordem. Para rodar:
//   node aula-2026-11-30/aula.js
// =====================================================================


// ---------------------------------------------------------------------
// 1. Revisão: forEach e o callback
// ---------------------------------------------------------------------
const frutas = ["Banana", "Uva", "Maçã"];

// O forEach recebe um callback e executa esse callback para cada item.
// Cada item de uma lista de frutas é uma... fruta!
frutas.forEach((fruta) => console.log(fruta.toUpperCase())); // BANANA, UVA, MAÇÃ


// ---------------------------------------------------------------------
// 2. Aquecimento: o que o forEach devolve?
// ---------------------------------------------------------------------
const precos = [10, 25, 8, 40, 15];

const r = precos.forEach((preco) => preco * 2);
console.log(r); // undefined → o forEach só percorre; ele sempre devolve undefined

// Para criar um array novo com os valores transformados, o método é o map:
const dobro = precos.map((preco) => preco * 2);
console.log(dobro); // [ 20, 50, 16, 80, 30 ]


// ---------------------------------------------------------------------
// 3. map com o índice: posições
// ---------------------------------------------------------------------
// 1º parâmetro do callback: o item. 2º parâmetro: o índice.
const posicoes = precos.map((preco, indice) => indice);
console.log(posicoes); // [ 0, 1, 2, 3, 4 ] → o map guarda o que o callback devolver


// ---------------------------------------------------------------------
// 4. Correção do ex02 (lista de 24/11): o ++ que não somou
// ---------------------------------------------------------------------
const tarefas = ["Estudar para a prova", "Lavar a louça", "Fazer os exercícios de JavaScript"];

// ERRADO: `${indice++}` usa o valor atual (0) e só DEPOIS soma 1
// tarefas.forEach((tarefa, indice) => console.log(`${indice++}. ${tarefa}`)); // 0. 1. 2.

// Funciona, mas confunde: `${++indice}` soma antes e muda a variável
tarefas.forEach((tarefa, indice) => console.log(`${++indice}. ${tarefa}`)); // 1. 2. 3.

// O MAIS CLARO: indice + 1 só calcula, não muda a variável
tarefas.forEach((tarefa, indice) => console.log(`${indice + 1}. ${tarefa}`)); // 1. 2. 3.


// ---------------------------------------------------------------------
// 5. Somar sem alterar: valor + 1 × valor++
// ---------------------------------------------------------------------
// valor = valor + 1, valor += 1 e valor++ ALTERAM a variável.
// valor + 1 só calcula e mostra, sem alterar.
let valor = 0;
console.log(valor);     // 0
valor++;                // agora valor vale 1
console.log(valor + 1); // 2 (só calculou, não mudou o valor)
console.log(valor);     // 1

// Exemplo da idade: quantos anos vou ter daqui a 10 anos?
let idade = 21;
console.log(idade + 10); // 31 → só calcula
console.log(idade);      // 21 → a idade original continua a mesma
// Com idade += 10, a variável passaria a valer 31 no resto do código.


// ---------------------------------------------------------------------
// 6. Correção do ex05 (lista de 24/11): o total com forEach
// ---------------------------------------------------------------------
const carrinho = [12, 30, 5, 18];
let total = 0; // let, porque o total vai mudar

carrinho.forEach((preco, indice) => {
  console.log(`Item ${indice + 1}: R$ ${preco}`);
  total += preco; // o mesmo que total = total + preco
  // CUIDADO: total =+ preco é total = +preco (troca o total pelo preço!)
});

console.log(`Total da compra: R$ ${total}`); // R$ 65


// ---------------------------------------------------------------------
// 7. Correção do ex10 (lista de 24/11): arrays paralelos
// ---------------------------------------------------------------------
// Os três arrays andam juntos: o índice 0 de um combina com o índice 0 dos outros.
const produtos    = ["Arroz", "Leite", "Café"];
const valores     = [25,      4,       25];
const quantidades = [2,       3,       1];

const subtotais = valores.map((valor, indice) => valor * quantidades[indice]);
console.log(subtotais); // [ 50, 12, 25 ]

produtos.forEach((produto, indice) => {
  console.log(`${quantidades[indice]}x ${produto} = R$ ${subtotais[indice]}`);
});

let totalNota = 0;
subtotais.forEach((subtotal) => {
  totalNota += subtotal;
});
console.log(`Total: R$ ${totalNota}`); // R$ 87


// ---------------------------------------------------------------------
// 8. Construindo o filtrar na mão
// ---------------------------------------------------------------------
function filtrar(lista, teste) {
  const nova = [];
  for (let i = 0; i < lista.length; i++) {
    let item = lista[i];   // DENTRO do for: um item novo a cada volta
    if (teste(item)) {     // o callback responde true ou false
      nova.push(item);     // passou no teste? vai para o array novo
    }
  }
  return nova;
}

console.log(filtrar(precos, (preco) => preco >= 20)); // [ 25, 40 ]
console.log(filtrar(precos, (preco) => preco >= 30)); // [ 40 ]


// ---------------------------------------------------------------------
// 9. filter: o filtrar que já vem pronto
// ---------------------------------------------------------------------
const caros = precos.filter((preco) => preco >= 20);
console.log("Itens caros:", caros); // [ 25, 40 ]
console.log(precos);                // [ 10, 25, 8, 40, 15 ] (o original não muda)


// ---------------------------------------------------------------------
// 10. find: o primeiro que passa no teste
// ---------------------------------------------------------------------
console.log(precos.find((preco) => preco > 20)); // 25 (o primeiro, não todos)

// Ninguém passa no teste:
console.log(precos.filter((preco) => preco > 100)); // [] → filter devolve SEMPRE um array
console.log(precos.find((preco) => preco > 100));   // undefined → find devolve um item, ou undefined


// ---------------------------------------------------------------------
// 11. Resumo: os 4 métodos
// ---------------------------------------------------------------------
// forEach → faz algo com cada um        → devolve undefined
// map     → transforma cada um          → array novo, do mesmo tamanho
// filter  → mantém quem passa no teste  → array novo, igual ou menor
// find    → acha o primeiro que passa   → o item (ou undefined)


// ---------------------------------------------------------------------
// 12. Exercício feito em aula: notas
// ---------------------------------------------------------------------
const notas = [5, 8, 6.5, 9, 4, 7];

const aprovadas = notas.filter((nota) => nota >= 7);
console.log(aprovadas, aprovadas.length); // [ 8, 9, 7 ] 3

const recuperacao = notas.filter((nota) => nota < 7);
console.log(recuperacao); // [ 5, 6.5, 4 ]

const primeiraNota = notas.find((nota) => nota < 5);
console.log(primeiraNota); // 4
