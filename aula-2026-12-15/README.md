# Lista de Exercícios Nivelados — CRUD com Arrays de Objetos (15/12/2026)

Série de **10 exercícios progressivos** sobre **CRUD**: as 4 operações de qualquer sistema de cadastro. Ela usa **só o que já apareceu nas listas anteriores** (23/11, 24/11, 30/11 e 01/12) e roda no terminal com `node`, sem página HTML.

| Letra | Operação | Em português | Como fazemos com arrays |
|---|---|---|---|
| **C** | Create | Cadastrar | montar o objeto e `push` |
| **R** | Read | Listar / buscar | `forEach` para listar, `find` para buscar um |
| **U** | Update | Alterar | `find` para achar o objeto e trocar a propriedade |
| **D** | Delete | Remover | `filter` para ficar com todos **menos** ele |

- **Permitido:**
  - objetos com chaves `{ }`: criar, ler e alterar propriedades;
  - arrays de objetos, `length` e `push`;
  - `forEach`, `map`, `filter` e `find`, com o item e o índice no callback;
  - funções criadas com `function` e arrow functions, parâmetros e `return`;
  - `let` e `const`;
  - template strings (crase e `${}`);
  - `console.log()`;
  - operadores aritméticos, de comparação (`>`, `>=`, `<`, `<=`, `===`, `!==`) e `+=`;
  - `if`, `else if` e `else`;
  - `undefined`, `true` e `false`;
  - métodos de string (`trim`, `toUpperCase`, `toLowerCase`).
- **Sem uso de:**
  - `splice`, `indexOf`, `findIndex`, `join`, `reduce`, `sort` e outros métodos que ainda não vimos;
  - `class`, `new` e `this`;
  - `var`.

## Como usar

- Resolva cada exercício diretamente nos arquivos `ex01.js` até `ex10.js`.
- Para executar um exercício no terminal:
  ```bash
  node aula-2026-12-15/ex01.js
  ```
- Os exercícios 03 e 07 **começam com erro de propósito**: rode o arquivo antes de corrigir.
- Cada enunciado traz a **saída esperada**. Compare com o que aparece no seu terminal.
- As sugestões de resolução estão na pasta `aula-2026-12-15/gabarito/`. Tente resolver antes de olhar!

## Mapa dos Exercícios

| # | Arquivo | Nível | Tema | CRUD |
|---|---|---|---|---|
| 01 | `ex01.js` | Nível 1 — Iniciante | A Agenda de Contatos | R |
| 02 | `ex02.js` | Nível 1 — Iniciante | Cadastrando Filmes | C + R |
| 03 | `ex03.js` | Nível 1 — Iniciante | Caça ao Erro: O Cadastro que Sumiu | C |
| 04 | `ex04.js` | Nível 2 — Básico | O Balcão da Papelaria | R (um item) |
| 05 | `ex05.js` | Nível 2 — Básico | Trocou de Número | U |
| 06 | `ex06.js` | Nível 2 — Básico | Limpando a Playlist | D |
| 07 | `ex07.js` | Nível 2 — Básico | Caça ao Erro: A Tarefa que Não Saía | D |
| 08 | `ex08.js` | Nível 3 — Intermediário | Academia Coude | C + R + U + D |
| 09 | `ex09.js` | Nível 3 — Intermediário | Biblioteca sem Bagunça | CRUD + validação |
| 10 | `ex10.js` | Nível 3 — Intermediário | Controle de Gastos do Mês (Desafio) | CRUD + filtro + resumo |

## As 3 pegadinhas do CRUD

1. **O `find` devolve `undefined` quando não acha.** Antes de alterar ou remover, confira: `if (aluno === undefined)`.
2. **O `filter` não muda o array original.** Ele devolve um array novo, que você precisa guardar: `alunos = alunos.filter(...)`.
3. **Por isso, o array que perde itens é `let`, e não `const`.** Com `const`, a linha acima dá `TypeError: Assignment to constant variable.`
