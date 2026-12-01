# Guia da Aula de 30/11/2026: `filter` e `find`

Resumo da aula para consulta e estudo. Todo o código mostrado aqui está em [`aula.js`](aula.js), na mesma ordem. Para rodar:

```bash
node aula-2026-11-30/aula.js
```

Na aula de 24/11 a gente construiu o `paraCada` e o `transformar` na mão e descobriu que eles já existem no JavaScript: o `forEach` e o `map`. Hoje a gente fez o mesmo caminho com mais dois métodos de array: construímos o **`filtrar`** na mão e depois usamos o pronto, o **`filter`**. Por fim, o **`find`**.

---

## 1. Revisão: `forEach` e o callback

```javascript
const frutas = ["Banana", "Uva", "Maçã"];

frutas.forEach((fruta) => console.log(fruta.toUpperCase())); // BANANA, UVA, MAÇÃ
```

- O `forEach` é um **método**: uma função que pertence a um valor e é chamada com ponto, a partir do array (`frutas.forEach(...)`). Ele **já vem pronto** no JavaScript.
- Ele recebe um **callback**: uma função que a gente **entrega** para outra função executar. O `forEach` executa esse callback uma vez para cada item.
- **Dê nomes que façam sentido:** cada item de uma lista de `frutas` é uma `fruta`; de `pessoas`, uma `pessoa`; de `carros`, um `carro`.

---

## 2. Aquecimento: o que o `forEach` devolve?

```javascript
const precos = [10, 25, 8, 40, 15];

const r = precos.forEach((preco) => preco * 2);
console.log(r); // undefined
```

A pegadinha: muita gente respondeu "os preços em dobro". Mas o `forEach` **só percorre** o array. Não importa o que o callback faça, **o `forEach` sempre devolve `undefined`**. O `r` guardou esse `undefined`: dá para guardar, mas não adianta.

Para criar um array novo com os valores transformados, o método é o `map`:

```javascript
const dobro = precos.map((preco) => preco * 2);
console.log(dobro); // [ 20, 50, 16, 80, 30 ]
```

---

## 3. `map` com o índice: posições

```javascript
const posicoes = precos.map((preco, indice) => indice);
console.log(posicoes); // [ 0, 1, 2, 3, 4 ]
```

- O callback do `map` (e do `forEach`) recebe **primeiro o item e depois o índice**. Com um parâmetro só, você recebe só o item.
- **O `map` guarda o que o callback devolver.** Aqui o callback devolve o índice, então o array novo fica com os índices: 0, 1, 2, 3 e 4.

---

## 4. Correção do ex02 da lista de 24/11: o `++` que não somou

```javascript
const tarefas = ["Estudar para a prova", "Lavar a louça", "Fazer os exercícios de JavaScript"];

tarefas.forEach((tarefa, indice) => console.log(`${indice++}. ${tarefa}`));  // 0. 1. 2.  ERRADO
tarefas.forEach((tarefa, indice) => console.log(`${++indice}. ${tarefa}`));  // 1. 2. 3.  funciona, mas confunde
tarefas.forEach((tarefa, indice) => console.log(`${indice + 1}. ${tarefa}`)); // 1. 2. 3.  o mais claro
```

**Por que começou em 0?** O `indice++` (com o `++` **depois**) primeiro **usa** o valor que já tinha e só depois soma 1. Na primeira volta, ele mostra 0 e só então vira 1.

O `++indice` (com o `++` **antes**) funciona, mas ele **muda** a variável no meio do texto, e isso confunde quem lê. Use **`indice + 1`**.

> **Comentário** é uma anotação que o JavaScript ignora: `// uma linha` ou `/* várias linhas */`. Serve para explicar o código para quem for ler.

---

## 5. Somar sem alterar: `valor + 1` × `valor++`

```javascript
let valor = 0;
console.log(valor);     // 0
valor++;                // agora valor vale 1
console.log(valor + 1); // 2 (só calculou)
console.log(valor);     // 1 (continua 1)
```

| Escrita | Altera a variável? |
|---|---|
| `valor = valor + 1` | sim |
| `valor += 1` (forma resumida) | sim |
| `valor++` | sim |
| `valor + 1` | **não**: só calcula |

**O exemplo da idade:** um script que mostra quantos anos eu vou ter daqui a 10 anos.

```javascript
let idade = 21;
console.log(idade + 10); // 31 → só calcula
console.log(idade);      // 21 → a idade original continua a mesma
```

Com `idade += 10`, a variável passaria a valer **31** no resto do código, e eu ainda tenho 21. Quando você só quer **mostrar** uma conta, use `+ 1`, `+ 10`… e não mude a variável.

---

## 6. Correção do ex05 da lista de 24/11: o total com `forEach`

```javascript
const carrinho = [12, 30, 5, 18];
let total = 0; // let, porque o total vai mudar

carrinho.forEach((preco, indice) => {
  console.log(`Item ${indice + 1}: R$ ${preco}`);
  total += preco; // o mesmo que total = total + preco
});

console.log(`Total da compra: R$ ${total}`); // R$ 65
```

- O callback faz **duas coisas** (mostrar e somar), então precisa de **chaves**.
- **O erro que apareceu em aula:** com `total =+ preco`, o total deu **18**. O `=+` não é um operador: o JavaScript lê `total = +preco`, ou seja, **troca** o total pelo preço da vez. No fim, sobra o último preço (18). O certo é **`+=`**.

---

## 7. Correção do ex10 da lista de 24/11: arrays paralelos

```javascript
const produtos    = ["Arroz", "Leite", "Café"];
const valores     = [25,      4,       25];
const quantidades = [2,       3,       1];

const subtotais = valores.map((valor, indice) => valor * quantidades[indice]);
console.log(subtotais); // [ 50, 12, 25 ]

produtos.forEach((produto, indice) => {
  console.log(`${quantidades[indice]}x ${produto} = R$ ${subtotais[indice]}`);
});
```

**Arrays paralelos** são arrays diferentes que compartilham o mesmo índice: o índice 0 de `produtos` combina com o índice 0 de `valores` e de `quantidades`. Leia como uma tabela: "o arroz custa 25 e foram 2".

O segredo é o **índice** do callback: com ele, você busca o valor certo nos outros arrays (`quantidades[indice]`, `subtotais[indice]`).

---

## 8. Construindo o `filtrar` na mão

E se eu quiser um array novo **só com alguns itens**? Por exemplo, só os preços de 20 para cima.

```javascript
function filtrar(lista, teste) {
  const nova = [];
  for (let i = 0; i < lista.length; i++) {
    let item = lista[i];
    if (teste(item)) {
      nova.push(item);
    }
  }
  return nova;
}

console.log(filtrar(precos, (preco) => preco >= 20)); // [ 25, 40 ]
console.log(filtrar(precos, (preco) => preco >= 30)); // [ 40 ]
```

Passo a passo:
- `const nova = []` cria o array novo, vazio.
- O `for` percorre a lista. `lista[i]` é o item da vez; guardar em `item` deixa o código mais fácil de ler.
- `teste(item)` executa o callback. Ele responde uma pergunta de **sim ou não** (`preco >= 20` dá `true` ou `false`).
- Se der `true`, o **item** vai para o array novo com `push`.
- `return nova` devolve o array pronto.

> **O erro que apareceu em aula:** a variável `item` foi criada **fora** do `for`. Ela tem que ser criada **dentro**, para pegar um item novo a cada volta.

---

## 9. `filter`: o `filtrar` que já vem pronto

```javascript
const caros = precos.filter((preco) => preco >= 20);
console.log("Itens caros:", caros); // [ 25, 40 ]
console.log(precos);                // [ 10, 25, 8, 40, 15 ]
```

- O **`filter`** ("filtrar") percorre o array e monta um **array novo** só com os itens que **passam no teste** do callback.
- Como no `forEach` e no `map`, a lista vem antes do ponto (`precos.filter`). Dentro dos parênteses vai só o callback.
- **O array original não muda.**

| | `map` | `filter` |
|---|---|---|
| O que o callback devolve | o item **transformado** | `true` ou `false` (passa ou não passa) |
| Tamanho do array novo | **igual** ao original | **igual ou menor**: no máximo, todos os itens |

---

## 10. `find`: o primeiro que passa no teste

E se eu quiser **um** item só, o primeiro que passar no teste?

```javascript
console.log(precos.find((preco) => preco > 20)); // 25
```

O 25 e o 40 passam no teste, mas o **`find`** ("achar") devolve só o **primeiro** que encontrar: o 25.

**E se ninguém passar no teste?**

```javascript
console.log(precos.filter((preco) => preco > 100)); // []
console.log(precos.find((preco) => preco > 100));   // undefined
```

- O `filter` devolve **sempre um array**. Se ninguém passar, o array vem **vazio**.
- O `find` devolve **um item**. Se ninguém passar, não tem item para devolver: vem **`undefined`**.

---

## 11. Resumo: os 4 métodos

| Método | O que faz | O que devolve |
|---|---|---|
| `forEach` | faz algo com cada item | `undefined` |
| `map` | transforma cada item | um array novo, do **mesmo tamanho** |
| `filter` | mantém quem passa no teste | um array novo, **igual ou menor** |
| `find` | acha o primeiro que passa no teste | **o item**, ou `undefined` |

---

## 12. Exercício feito em aula: notas

**Enunciado (8 minutos):** com `const notas = [5, 8, 6.5, 9, 4, 7];`:
1. filtre as notas aprovadas (7 ou mais) e mostre quantas são;
2. filtre as notas de recuperação (abaixo de 7);
3. ache a primeira nota abaixo de 5.

```javascript
const aprovadas = notas.filter((nota) => nota >= 7);
console.log(aprovadas, aprovadas.length); // [ 8, 9, 7 ] 3

const recuperacao = notas.filter((nota) => nota < 7);
console.log(recuperacao); // [ 5, 6.5, 4 ]

const primeiraNota = notas.find((nota) => nota < 5);
console.log(primeiraNota); // 4
```

O `length` é uma **propriedade** do array: a quantidade de itens. Como o `filter` devolve um array, `aprovadas.length` diz quantas notas passaram.

---

## 13. Colinha

| Conceito | Resumo |
|---|---|
| Callback | Função **entregue** como argumento para outra função executar |
| Método | Função que pertence a um valor, chamada com ponto: `precos.filter(...)` |
| `forEach` | Sempre devolve `undefined`. Não adianta guardar numa variável |
| `map` | Guarda o que o callback devolver |
| `valor + 1` × `valor++` | `+ 1` só calcula; `++`, `+=` e `= valor + 1` alteram a variável |
| `+=` × `=+` | `total += preco` soma; `total =+ preco` troca o total pelo preço |
| `filter(callback)` | Array novo com quem passa no teste. O original não muda |
| `find(callback)` | O primeiro item que passa no teste, ou `undefined` |
| `>=` | Lê-se "maior **ou igual**" |
| `length` | **Propriedade**: quantidade de itens do array (ou de letras da string) |

**Próxima aula:** objetos (o "array associativo" do PHP) e arrays de objetos, usando os 4 métodos.
