# Guia da Aula de 01/12/2026: Objetos

Resumo da aula para consulta e estudo. Todo o código mostrado aqui está em [`aula.js`](aula.js), na mesma ordem. Para rodar:

```bash
node aula-2026-12-01/aula.js
```

Até a aula de 30/11, a gente guardava as informações em **arrays**: uma lista de preços, uma lista de nomes. Hoje apareceu um jeito novo de guardar informação: o **objeto**, que junta várias informações de **uma mesma coisa**. Depois juntamos os dois: um **array de objetos**, usando os 4 métodos que já conhecemos (`forEach`, `map`, `filter` e `find`).

---

## 1. Aquecimento: prever a saída

```javascript
const precos = [10, 25, 8, 40, 15];

const carosErrado = precos.filter((preco) => { preco > 20; });
console.log(carosErrado); // []

const caros = precos.filter((preco) => preco > 20);
console.log(caros); // [ 25, 40 ]

console.log(precos.find((preco) => preco > 20));  // 25
console.log(precos.find((preco) => preco > 100)); // undefined
```

- **Por que `[]`?** Com **chaves**, a arrow function perde o `return` implícito. O callback faz a comparação mas não devolve nada (devolve `undefined`), e o `filter` entende isso como "não passou no teste". Para consertar: **tire as chaves** ou **mantenha as chaves e escreva o `return`**.
- O `find` devolve o **primeiro** item que passa no teste: o 25. Se nenhum passar, devolve `undefined`.

---

## 2. O problema dos arrays paralelos

Lembra do ex10 da aula de 24/11, a nota fiscal? Três arrays andando juntos: o índice 0 de um combina com o índice 0 dos outros. Agora imagine que o mercado parou de vender leite, e alguém apagou o `"Leite"` **só** do array de produtos:

```javascript
const produtos    = ["Arroz", "Café"];   // o "Leite" foi apagado SÓ daqui
const precosNota  = [25, 4, 25];
const quantidades = [2, 3, 1];

produtos.forEach((produto, indice) => {
  console.log(`${quantidades[indice]}x ${produto} = R$ ${precosNota[indice] * quantidades[indice]}`);
});
// 2x Arroz = R$ 50
// 3x Café = R$ 12
```

Três cafés por 12 reais? O café pegou o preço e a quantidade do **leite**. E o pior: **não deu erro nenhum**, a nota só ficou errada. O problema é que as informações de um produto estão **espalhadas** em três lugares. Num código grande, cada mudança teria que ser repetida em todos eles.

---

## 3. Do array associativo do PHP ao objeto

No PHP, além do array **indexado** (posições 0, 1, 2…), existe o array **associativo**, em que cada valor tem um **nome** (uma chave). No JavaScript não existe array associativo: para isso a gente usa um **objeto**.

```javascript
// PHP: $gato = ['nome' => 'Jeremias', 'idade' => 2];
const gatoDomestico = {
  nome: "Jeremias",
  idade: 2,
  som: "meow",
  raca: "laranja",
};
console.log(gatoDomestico); // { nome: 'Jeremias', idade: 2, som: 'meow', raca: 'laranja' }
```

- **Array é com colchetes `[ ]`. Objeto é com chaves `{ }`.**
- Cada par `nome: valor` é uma **propriedade**: uma característica do objeto. No PHP era a setinha `=>`, aqui são **dois-pontos**.
- As propriedades são separadas por **vírgula**. A vírgula depois da última propriedade é **permitida**, como no PHP, e muita gente usa porque facilita acrescentar uma linha depois.
- Um objeto pode ter propriedades e **métodos**. Método é uma **função guardada numa propriedade** do objeto (veja a seção 15).

---

## 4. Ler uma propriedade

```javascript
const produto = {
  nome: "Arroz",
  valor: 25,
  quantidade: 2,
};

console.log(produto.nome);       // Arroz
console.log(produto["nome"]);    // Arroz
console.log(produto.valor * produto.quantidade); // 50
```

- Leia `produto.nome` assim: "dentro do objeto produto, acesse a propriedade nome", ou "o nome **do** produto".
- O **ponto** é a forma mais usada. Os **colchetes com o nome entre aspas** também funcionam, como no PHP.
- **Quando os colchetes são necessários?** Quando o nome da propriedade está **guardado numa variável**:
  ```javascript
  const campo = "valor";
  console.log(produto[campo]); // 25 → produto.campo procuraria uma propriedade chamada "campo"
  ```
- **Esse ponto vocês já usavam:** `produtos.length` é uma **propriedade** do array (sem parênteses) e `produtos.filter(...)` é um **método** (com parênteses, porque é uma função que vai ser executada).

---

## 5. Alterar uma propriedade

```javascript
produto.nome = "Feijão";
console.log(produto.nome); // Feijão

produto.valor += 10;
console.log(produto.valor); // 35
```

Para alterar, é só acessar a propriedade e **atribuir um valor novo**, como numa variável. O `+=` também funciona.

---

## 6. Criar uma propriedade nova e ler uma que não existe

```javascript
produto.tipo = "integral";
console.log(produto); // { nome: 'Feijão', valor: 35, quantidade: 2, tipo: 'integral' }

console.log(produto.validade); // undefined
```

- `tipo` não existia: foi **criada**. A escrita é igual à de alterar: objeto, ponto, nome, igual, valor.
- `validade` não existe: ler uma propriedade que não existe **não dá erro**, dá **`undefined`**.

---

## 7. Rodada 1: o filme

```javascript
const filme = { titulo: "Central do Brasil", ano: 1998, nota: 8 };
console.log(`${filme.titulo} (${filme.ano}) - nota ${filme.nota}`); // Central do Brasil (1998) - nota 8

filme.nota = 9;
filme.genero = "drama";
console.log(filme); // { titulo: 'Central do Brasil', ano: 1998, nota: 9, genero: 'drama' }

console.log(filme.diretor);              // undefined
console.log(`${2026 - filme.ano} anos`); // 28 anos
```

Dentro do `${ }` cabe qualquer expressão: uma propriedade (`filme.titulo`) ou uma conta (`2026 - filme.ano`).

### Por que a `mensagemFinal` continuou com nota 8?

Na resolução, a mensagem foi guardada numa variável **antes** de mudar a nota:

```javascript
const mensagemFinal = `${filme.titulo} (${filme.ano}) - nota ${filme.nota}`;
filme.nota = 9;
console.log(mensagemFinal); // Central do Brasil (1998) - nota 8
```

A template string é **montada na hora em que a linha é executada**. Naquele momento a nota era 8, e a `mensagemFinal` guardou o **texto pronto**: `"Central do Brasil (1998) - nota 8"`. Ela não guarda a "fórmula", então mudar `filme.nota` depois não muda um texto que já foi montado. Para mostrar a nota nova, **monte a mensagem de novo** depois da alteração.

---

## 8. Array de objetos

Como resolver o problema dos arrays paralelos? Um array só, em que **cada item é um objeto** com tudo de um produto:

```javascript
const compras = [
  { produto: "Arroz", valor: 25, quantidade: 2 },
  { produto: "Leite", valor: 4,  quantidade: 3 },
  { produto: "Café",  valor: 25, quantidade: 1 },
];

console.log(compras[0]);         // { produto: 'Arroz', valor: 25, quantidade: 2 }
console.log(compras[0].produto); // Arroz
console.log(compras.length);     // 3
```

- **Colchetes por fora** (é um array), **chaves por dentro** (cada item é um objeto). Um objeto por linha deixa fácil de ler.
- **Primeiro o índice, depois o ponto:** `compras[0]` é o objeto inteiro do arroz; `compras[0].produto` é o produto dele.
- `compras.length` é o tamanho do **array** (3 objetos). O objeto em si **não tem** `length`.
- Se o leite sair da lista, você apaga **uma linha**, e nada mais desalinha.

---

## 9. O ex10 (nota fiscal) refeito com objetos

```javascript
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
```

- Em cada volta, o parâmetro do callback (`mercadoria`) é **um objeto inteiro**. Na primeira volta, o do arroz.
- **Não precisa mais do índice** para buscar nada em outro array: está tudo no mesmo objeto.
- O total continua igual ao do ex05: `let` **fora** do `forEach` e `+=` dentro.

---

## 10. Os 4 métodos com objetos: a cantina

```javascript
const cantina = [
  { nome: "Coxinha",       preco: 6, categoria: "salgado" },
  { nome: "Pão de queijo", preco: 4, categoria: "salgado" },
  { nome: "Suco",          preco: 7, categoria: "bebida"  },
  { nome: "Brigadeiro",    preco: 3, categoria: "doce"    },
  { nome: "Pastel",        preco: 9, categoria: "salgado" },
];

cantina.forEach((item) => console.log(`${item.nome} - R$ ${item.preco}`)); // o cardápio

const nomes = cantina.map((item) => item.nome);
console.log(nomes); // [ 'Coxinha', 'Pão de queijo', 'Suco', 'Brigadeiro', 'Pastel' ]

const salgados = cantina.filter((item) => item.categoria === "salgado");
console.log(salgados); // os 3 objetos: Coxinha, Pão de queijo e Pastel

const suco = cantina.find((item) => item.nome === "Suco");
console.log(suco);       // { nome: 'Suco', preco: 7, categoria: 'bebida' }
console.log(suco.preco); // 7
```

| Método | O que faz | O que devolve |
|---|---|---|
| `forEach` | percorre e faz algo com cada objeto | `undefined` |
| `map` | **transforma** cada objeto (aqui, pega só o nome) | um array novo, **do mesmo tamanho** |
| `filter` | **seleciona** os objetos que passam no teste | um array novo com os **objetos inteiros** que passaram |
| `find` | **acha** o primeiro objeto que passa no teste | **o objeto** (ou `undefined`) |

- **map ou filter?** Para pegar **um dado** de cada objeto (só os nomes), é `map`: ninguém fica de fora. Para **escolher alguns** objetos (só os salgados), é `filter`.
- O `filter` **não apaga nada** do array original: a `cantina` continua com os 5 itens. Ele cria um array **novo** só com os que passaram.

### O `find` que não acha nada

```javascript
const pizza = cantina.find((item) => item.nome === "Pizza");
console.log(pizza);       // undefined
console.log(pizza.preco); // TypeError: Cannot read properties of undefined (reading 'preco')
```

Não tem pizza na cantina, então o `find` devolve `undefined`. E pedir uma propriedade **de** `undefined` dá **erro**. Lembre sempre: o `find` **pode não achar**.

---

## 11. Encadeando métodos

O `filter` devolve um array, e em array dá para chamar o `map`. Então dá para chamar um método **depois do outro**:

```javascript
const baratos = cantina
  .filter((item) => item.preco <= 6)
  .map((item) => item.nome);
console.log(baratos); // [ 'Coxinha', 'Pão de queijo', 'Brigadeiro' ]
```

Leia em português: "da cantina, **filtra** os itens com preço **menor ou igual** a 6; depois, do resultado, **mapeia** só o nome". Quebrar a linha antes de cada `.` deixa mais fácil de ler.

---

## 12. Rodada 2: os livros

```javascript
const livros = [
  { titulo: "Dom Casmurro",      autor: "Machado de Assis",     ano: 1899 },
  { titulo: "O Cortiço",         autor: "Aluísio Azevedo",      ano: 1890 },
  { titulo: "Capitães da Areia", autor: "Jorge Amado",          ano: 1937 },
  { titulo: "O Alquimista",      autor: "Paulo Coelho",         ano: 1988 },
  { titulo: "Torto Arado",       autor: "Itamar Vieira Junior", ano: 2019 },
];

livros.forEach((livro) => console.log(`${livro.titulo} (${livro.ano})`)); // Dom Casmurro (1899) ...

const titulos = livros.map((livro) => livro.titulo);

const recentes = livros.filter((livro) => livro.ano > 1950);
console.log(recentes.length); // 2 (O Alquimista e Torto Arado)

const doJorge = livros.find((livro) => livro.autor === "Jorge Amado");
console.log(doJorge.titulo); // Capitães da Areia
```

Para saber **quantos** livros passaram no filtro, use o `length` do array que o `filter` devolveu.

---

## 13. A comanda: `forEach` + `find` + total

O cliente pediu 2 coxinhas e 1 suco. O pedido só tem o **nome** e a **quantidade**; o **preço** está na cantina. O que os dois arrays têm em comum é o **nome**:

```javascript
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
```

- Para **cada linha** do pedido, o `find` procura **na cantina** o produto com o mesmo nome da linha.
- São dois callbacks, um dentro do outro. Por isso cada parâmetro tem um nome diferente (`linha` e `produtoCantina`), para não confundir.
- **E se o cliente pedir uma pizza?** O `find` devolve `undefined` e `item.preco` dá o mesmo `TypeError` da seção 10. Na lista de exercícios você vai tratar esse caso com um `if`.

---

## 14. Rodada 3: o carrinho

```javascript
const carrinho = [
  { nome: "Caderno", preco: 15, quantidade: 3 },
  { nome: "Caneta",  preco: 2,  quantidade: 10 },
  { nome: "Mochila", preco: 90, quantidade: 1 },
];

let totalCarrinho = 0;
carrinho.forEach((item) => {
  totalCarrinho += item.preco * item.quantidade;
});
console.log(`Total: R$ ${totalCarrinho}`); // Total: R$ 155

const maisDeUm = carrinho.filter((item) => item.quantidade > 1).map((item) => item.nome);
console.log(maisDeUm); // [ 'Caderno', 'Caneta' ]

const mochila = carrinho.find((item) => item.nome === "Mochila");
console.log(`A mochila custa R$ ${mochila.preco}`); // A mochila custa R$ 90
```

"Maior que 1" é `> 1`, não `>= 1` (que é "maior **ou igual**" e deixaria a mochila entrar).

---

## 15. `typeof`: o `console` também é um objeto

```javascript
console.log(typeof "Olá, mundo"); // string
console.log(typeof cantina[0]);   // object
console.log(typeof console);      // object
console.log(typeof console.log);  // function
```

O `console`, que a gente usa desde a primeira aula, é um **objeto**. E o `log` é uma propriedade dele que guarda uma **função**: por isso ele é um **método**. O `typeof` mostra `function`, mas `console.log` é "o método `log` **do** `console`", o mesmo ponto de hoje.

---

## 16. Colinha

```javascript
const produto = { nome: "Arroz", valor: 25 };  // criar
produto.nome;                                  // ler (ou produto["nome"])
produto.valor = 30;                            // alterar (já existia)
produto.tipo = "integral";                     // criar propriedade (não existia)
produto.validade;                              // undefined (não existe, não dá erro)

const lista = [ { nome: "A", preco: 1 }, { nome: "B", preco: 2 } ];
lista[0].nome;                                 // primeiro o índice, depois o ponto
lista.forEach((item) => console.log(item.nome));
lista.map((item) => item.nome);                // [ 'A', 'B' ]
lista.filter((item) => item.preco > 1);        // [ { nome: 'B', preco: 2 } ] (objetos inteiros)
lista.find((item) => item.nome === "B");       // { nome: 'B', preco: 2 } (ou undefined)
lista.filter((item) => item.preco > 1).map((item) => item.nome); // [ 'B' ]
```
