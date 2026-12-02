// =====================================================================
// Aula de 01/12/2026 — Objetos: do array associativo do PHP ao objeto,
// arrays de objetos e os 4 métodos (forEach, map, filter, find) com objetos
// Todo o código mostrado em aula, na ordem. Para rodar:
//   node aula-2026-12-01/aula.js
// =====================================================================


// ---------------------------------------------------------------------
// 1. Aquecimento: prever a saída
// ---------------------------------------------------------------------
const precos = [10, 25, 8, 40, 15];

// Com chaves e SEM return, o callback devolve undefined: ninguém passa no teste
const carosErrado = precos.filter((preco) => { preco > 20; });
console.log(carosErrado); // []

// Sem chaves, o return é implícito
const caros = precos.filter((preco) => preco > 20);
console.log(caros); // [ 25, 40 ]

console.log(precos.find((preco) => preco > 20));  // 25 → o PRIMEIRO que passa no teste
console.log(precos.find((preco) => preco > 100)); // undefined → ninguém passou


// ---------------------------------------------------------------------
// 2. O problema dos arrays paralelos (o ex10 da aula de 24/11)
// ---------------------------------------------------------------------
// Apagamos o "Leite" SÓ do array de produtos. Os outros dois continuam com ele.
const produtos    = ["Arroz", "Café"];
const precosNota  = [25, 4, 25];
const quantidades = [2, 3, 1];

produtos.forEach((produto, indice) => {
  console.log(`${quantidades[indice]}x ${produto} = R$ ${precosNota[indice] * quantidades[indice]}`);
});
// 2x Arroz = R$ 50
// 3x Café = R$ 12   ← o café pegou o preço e a quantidade do leite, e NÃO deu erro


// ---------------------------------------------------------------------
// 3. Do array associativo do PHP ao objeto
// ---------------------------------------------------------------------
// PHP: $gato = ['nome' => 'Jeremias', 'idade' => 2];
// JS:  objeto, com chaves { } e dois-pontos no lugar da setinha =>
const gatoDomestico = {
  nome: "Jeremias",
  idade: 2,
  som: "meow",
  raca: "laranja",
};
console.log(gatoDomestico); // { nome: 'Jeremias', idade: 2, som: 'meow', raca: 'laranja' }


// ---------------------------------------------------------------------
// 4. O objeto produto: criar e ler propriedades
// ---------------------------------------------------------------------
const produto = {
  nome: "Arroz",
  valor: 25,
  quantidade: 2,
};
console.log(produto); // { nome: 'Arroz', valor: 25, quantidade: 2 }

// Ler: "dentro do objeto produto, acesse a propriedade nome"
console.log(produto.nome);       // Arroz  ← a forma mais usada
console.log(produto["nome"]);    // Arroz  ← também funciona, como no PHP
console.log(produto.valor * produto.quantidade); // 50

// Propriedade × método: os dois usam ponto, mas o método leva parênteses
console.log(produtos.length);                                  // 2 → propriedade
console.log(produtos.filter((nomeProduto) => nomeProduto === "Café")); // [ 'Café' ] → método


// ---------------------------------------------------------------------
// 5. Alterar uma propriedade
// ---------------------------------------------------------------------
produto.nome = "Feijão";
console.log(produto.nome); // Feijão

produto.valor += 10;
console.log(produto.valor); // 35


// ---------------------------------------------------------------------
// 6. Criar uma propriedade nova e ler uma que não existe
// ---------------------------------------------------------------------
produto.tipo = "integral";   // tipo não existia: foi CRIADA
console.log(produto);        // { nome: 'Feijão', valor: 35, quantidade: 2, tipo: 'integral' }

console.log(produto.validade); // undefined → não existe, mas não dá erro


// ---------------------------------------------------------------------
// 7. Rodada 1 (resolvida): o filme
// ---------------------------------------------------------------------
const filme = { titulo: "Central do Brasil", ano: 1998, nota: 8 };
console.log(`${filme.titulo} (${filme.ano}) - nota ${filme.nota}`); // Central do Brasil (1998) - nota 8

// O que aconteceu em aula com a variável mensagemFinal:
const mensagemFinal = `${filme.titulo} (${filme.ano}) - nota ${filme.nota}`;
filme.nota = 9;
filme.genero = "drama";
console.log(mensagemFinal); // ... nota 8  ← o texto foi montado ANTES de mudar a nota
console.log(`${filme.titulo} (${filme.ano}) - nota ${filme.nota}`); // ... nota 9 ← montado agora
console.log(filme); // { titulo: 'Central do Brasil', ano: 1998, nota: 9, genero: 'drama' }

console.log(filme.diretor);              // undefined
console.log(`${2026 - filme.ano} anos`); // 28 anos


// ---------------------------------------------------------------------
// 8. Array de objetos: a lista de compras
// ---------------------------------------------------------------------
const compras = [
  { produto: "Arroz", valor: 25, quantidade: 2 },
  { produto: "Leite", valor: 4,  quantidade: 3 },
  { produto: "Café",  valor: 25, quantidade: 1 },
];

console.log(compras[0]);         // { produto: 'Arroz', valor: 25, quantidade: 2 } → primeiro o índice
console.log(compras[0].produto); // Arroz → depois o ponto
console.log(compras.length);     // 3 → o array tem 3 objetos


// ---------------------------------------------------------------------
// 9. O ex10 (nota fiscal) refeito com objetos
// ---------------------------------------------------------------------
let totalNota = 0;

compras.forEach((mercadoria) => {
  const subtotal = mercadoria.valor * mercadoria.quantidade;
  console.log(`${mercadoria.quantidade}x ${mercadoria.produto} = R$ ${subtotal}`);
  totalNota += subtotal;
});

console.log(`Total: R$ ${totalNota}`);
// 2x Arroz = R$ 50
// 3x Leite = R$ 12
// 1x Café = R$ 25
// Total: R$ 87


// ---------------------------------------------------------------------
// 10. Os 4 métodos com objetos: a cantina
// ---------------------------------------------------------------------
const cantina = [
  { nome: "Coxinha",       preco: 6, categoria: "salgado" },
  { nome: "Pão de queijo", preco: 4, categoria: "salgado" },
  { nome: "Suco",          preco: 7, categoria: "bebida"  },
  { nome: "Brigadeiro",    preco: 3, categoria: "doce"    },
  { nome: "Pastel",        preco: 9, categoria: "salgado" },
];

// forEach: o cardápio
cantina.forEach((item) => console.log(`${item.nome} - R$ ${item.preco}`));

// map: um array novo só com os nomes
const nomes = cantina.map((item) => item.nome);
console.log(nomes); // [ 'Coxinha', 'Pão de queijo', 'Suco', 'Brigadeiro', 'Pastel' ]

// filter: só os salgados (devolve os OBJETOS inteiros)
const salgados = cantina.filter((item) => item.categoria === "salgado");
console.log(salgados); // Coxinha, Pão de queijo e Pastel (3 objetos)

// find: o primeiro item que se chama "Suco" (devolve o OBJETO)
const suco = cantina.find((item) => item.nome === "Suco");
console.log(suco);       // { nome: 'Suco', preco: 7, categoria: 'bebida' }
console.log(suco.preco); // 7

// find que não acha nada
const pizza = cantina.find((item) => item.nome === "Pizza");
console.log(pizza); // undefined
// console.log(pizza.preco);
// TypeError: Cannot read properties of undefined (reading 'preco')
// → não dá para pegar uma propriedade de undefined


// ---------------------------------------------------------------------
// 11. Encadeando métodos: filter e depois map
// ---------------------------------------------------------------------
const baratos = cantina
  .filter((item) => item.preco <= 6) // primeiro: só os de ATÉ 6 reais (menor ou igual)
  .map((item) => item.nome);         // depois: só o nome de cada um
console.log(baratos); // [ 'Coxinha', 'Pão de queijo', 'Brigadeiro' ]


// ---------------------------------------------------------------------
// 12. Rodada 2 (resolvida): os livros
// ---------------------------------------------------------------------
const livros = [
  { titulo: "Dom Casmurro",      autor: "Machado de Assis",     ano: 1899 },
  { titulo: "O Cortiço",         autor: "Aluísio Azevedo",      ano: 1890 },
  { titulo: "Capitães da Areia", autor: "Jorge Amado",          ano: 1937 },
  { titulo: "O Alquimista",      autor: "Paulo Coelho",         ano: 1988 },
  { titulo: "Torto Arado",       autor: "Itamar Vieira Junior", ano: 2019 },
];

// a) Mostre cada livro assim: Dom Casmurro (1899)
livros.forEach((livro) => console.log(`${livro.titulo} (${livro.ano})`));

// b) Crie um array só com os títulos
const titulos = livros.map((livro) => livro.titulo);
console.log(titulos);

// c) Livros publicados depois de 1950, e quantos são
const recentes = livros.filter((livro) => livro.ano > 1950);
console.log(recentes);        // O Alquimista e Torto Arado
console.log(recentes.length); // 2

// d) Ache o livro do Jorge Amado e mostre o título
const doJorge = livros.find((livro) => livro.autor === "Jorge Amado");
console.log(doJorge.titulo); // Capitães da Areia


// ---------------------------------------------------------------------
// 13. A comanda: forEach + find + total
// ---------------------------------------------------------------------
// O pedido só tem o nome e a quantidade. O preço está na cantina.
const pedido = [
  { nome: "Coxinha", quantidade: 2 },
  { nome: "Suco",    quantidade: 1 },
];

let totalPedido = 0;

pedido.forEach((linha) => {
  const item = cantina.find((produtoCantina) => produtoCantina.nome === linha.nome);
  const subtotal = item.preco * linha.quantidade;
  console.log(`${linha.quantidade}x ${linha.nome} = R$ ${subtotal}`);
  totalPedido += subtotal;
});

console.log(`Total: R$ ${totalPedido}`);
// 2x Coxinha = R$ 12
// 1x Suco = R$ 7
// Total: R$ 19

// Se o pedido tiver { nome: "Pizza", quantidade: 1 }, o find devolve undefined
// e item.preco dá: TypeError: Cannot read properties of undefined (reading 'preco')


// ---------------------------------------------------------------------
// 14. Rodada 3 (resolvida): o carrinho
// ---------------------------------------------------------------------
const carrinho = [
  { nome: "Caderno", preco: 15, quantidade: 3 },
  { nome: "Caneta",  preco: 2,  quantidade: 10 },
  { nome: "Mochila", preco: 90, quantidade: 1 },
];

// a) Some preço × quantidade de todos
let totalCarrinho = 0;
carrinho.forEach((item) => {
  totalCarrinho += item.preco * item.quantidade;
});
console.log(`Total: R$ ${totalCarrinho}`); // Total: R$ 155

// b) Nomes dos itens com quantidade MAIOR que 1
const maisDeUm = carrinho.filter((item) => item.quantidade > 1).map((item) => item.nome);
console.log(maisDeUm); // [ 'Caderno', 'Caneta' ]

// c) Ache a mochila e mostre o preço
const mochila = carrinho.find((item) => item.nome === "Mochila");
console.log(`A mochila custa R$ ${mochila.preco}`); // A mochila custa R$ 90


// ---------------------------------------------------------------------
// 15. typeof: o console também é um objeto
// ---------------------------------------------------------------------
console.log(typeof "Olá, mundo");  // string
console.log(typeof cantina[0]);    // object
console.log(typeof console);       // object
console.log(typeof console.log);   // function → o log é um MÉTODO do console:
                                   // uma função guardada numa propriedade do objeto
