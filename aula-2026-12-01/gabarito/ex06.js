/*
 * Gabarito — Exercício 06: Caça ao Erro: Propriedade de undefined
 * Nível 1 — Iniciante
 */

const cardapio = [
  { nome: "Hambúrguer", preco: 20 },
  { nome: "Batata",     preco: 12 },
];

// Por que deu erro?
// Não tem "Pizza" no cardápio, então o find devolve undefined.
// pizza.preco é o mesmo que pedir "o preço de undefined", e não dá para
// pegar uma propriedade de undefined:
// TypeError: Cannot read properties of undefined (reading 'preco')

const pizza = cardapio.find((item) => item.nome === "Pizza");

if (pizza === undefined) {
  console.log("Pizza não está no cardápio");
} else {
  console.log(`Pizza custa R$ ${pizza.preco}`);
}

const batata = cardapio.find((item) => item.nome === "Batata");

if (batata === undefined) {
  console.log("Batata não está no cardápio");
} else {
  console.log(`Batata custa R$ ${batata.preco}`);
}
// Pizza não está no cardápio
// Batata custa R$ 12
