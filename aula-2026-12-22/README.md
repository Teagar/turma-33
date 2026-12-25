# Lista de Exercícios Nivelados — Banco de Dados: Pet Shop da Coude (aulas de 21 e 22/12/2026)

Série de **12 exercícios progressivos** de **SQL no MySQL**, feitos só com o que vimos nas duas primeiras aulas de banco de dados. Do 01 ao 10: criar, cadastrar e consultar. O 11 e o 12: alterar e apagar. O tema é diferente do da aula (lá era a escola) de propósito: é para refazer o caminho sozinho.

**Entrega: na volta do recesso, segunda, 04/01.**

📖 O resumo das aulas está em [`aula.md`](aula.md), e todo o SQL mostrado em aula está em [`aula.sql`](aula.sql).

- **Permitido:**
  - `DROP SCHEMA IF EXISTS`, `CREATE SCHEMA` (ou `CREATE DATABASE`, que é a mesma coisa), `IF NOT EXISTS` e `USE`;
  - `CREATE TABLE` com `INT`, `VARCHAR(n)`, `DATE`, `AUTO_INCREMENT`, `PRIMARY KEY`, `NOT NULL` e `UNIQUE`;
  - `DESCRIBE`;
  - `INSERT INTO ... VALUES`, com uma ou várias linhas, e `NULL`;
  - `SELECT` com `*` ou com colunas, `WHERE` (`=`, `>`, `>=`, `<`, `<=`, `IS NULL`) e `ORDER BY` (com e sem `DESC`);
  - `UPDATE ... SET ... WHERE id = ...` e `DELETE FROM ... WHERE id = ...`;
  - comentários com `--`.
- **Sem uso de:**
  - `AND`, `OR`, `LIMIT`, `COUNT` e qualquer outro comando que ainda não vimos;
  - `DECIMAL` (por isso o peso dos pets está em **gramas** e os preços em **reais inteiros**).

## Como usar

- Cada exercício é um arquivo: `ex01.sql` até `ex12.sql`. Abra no **MySQL Workbench** (File → Open SQL Script), escreva a sua resposta embaixo do enunciado e execute tudo com `Ctrl+Shift+Enter` (o raio ⚡).
- **Eles dependem um do outro**: o 02 usa o banco do 01, o 04 usa a tabela do 02, e assim por diante. Faça na ordem.
- Todos começam com `USE petshop;` (menos o 01, que cria o banco).
- Quando o arquivo tem vários `SELECT`, cada resultado aparece numa aba (`Result 1`, `Result 2`…) embaixo do grid. As tabelas de "saída esperada" são o que aparece nessas abas.
- **Lembre da aula: o que foi executado fica feito.** Rodou um `INSERT` duas vezes e os pets ficaram repetidos? Rode tudo de novo **a partir do `ex01.sql`**: o `DROP` dele recomeça do zero.
- Os exercícios 03, 06 e 12 **começam com erros de propósito**: rode antes de corrigir e leia a mensagem do Output.
- Cada enunciado traz a **saída esperada**. Compare com a sua.
- As sugestões de resolução estão na pasta `gabarito/`. Tente resolver antes de olhar!

## Mapa dos Exercícios

| # | Arquivo | Nível | Tema | Comandos |
|---|---|---|---|---|
| 01 | `ex01.sql` | Nível 1 — Iniciante | Abrindo o pet shop | `DROP SCHEMA`, `CREATE SCHEMA`, `USE` |
| 02 | `ex02.sql` | Nível 1 — Iniciante | A tabela de pets | `CREATE TABLE`, tipos, `DESCRIBE` |
| 03 | `ex03.sql` | Nível 1 — Iniciante | Caça ao erro: a tabela que não nasce | erro 1064, `UNIQUE` |
| 04 | `ex04.sql` | Nível 2 — Básico | O primeiro cliente | `INSERT` de uma linha |
| 05 | `ex05.sql` | Nível 2 — Básico | Chegou todo mundo | `INSERT` de várias linhas, `NULL` |
| 06 | `ex06.sql` | Nível 2 — Básico | Caça ao erro: os serviços | erros 1054, 1136, 1364, 1146 e 1062 |
| 07 | `ex07.sql` | Nível 2 — Básico | Só os cachorros | `SELECT` com colunas e `WHERE` |
| 08 | `ex08.sql` | Nível 3 — Intermediário | Pesos, datas e quem não tem raça | `WHERE` com número, data e `IS NULL` |
| 09 | `ex09.sql` | Nível 3 — Intermediário | Em ordem | `ORDER BY`, `DESC` |
| 10 | `ex10.sql` | Nível 3 — Intermediário | O balcão do pet shop (desafio) | `WHERE` + `ORDER BY` |
| 11 | `ex11.sql` | Nível 3 — Intermediário | Atualizando as fichas | `UPDATE` pelo id |
| 12 | `ex12.sql` | Nível 3 — Intermediário | Caça ao erro: quem sai e quem muda | erros 1175 e 1064, `DELETE` |

## Os erros mais comuns

| Mensagem | O que fazer |
|---|---|
| `1007 Can't create database ... database exists` | O banco já existe. Não execute o `CREATE` de novo (ou comece pelo `DROP SCHEMA IF EXISTS`). |
| `1046 No database selected` | Faltou o `USE petshop;` no começo do arquivo. |
| `1050 Table ... already exists` | A tabela já foi criada. Refaça a partir do `ex01.sql`, ou use `IF NOT EXISTS`. |
| `1062 Duplicate entry ...` | Você cadastrou de novo algo que é `UNIQUE`. Comente o `INSERT` que já rodou. |
| `1064 You have an error in your SQL syntax ... near '...'` | Erro de digitação. O erro está **logo antes** do trecho que aparece depois do `near`. |
| `1175 You are using safe update mode ...` | `UPDATE`/`DELETE` sem `WHERE` pelo id. Descubra o id com um `SELECT`. |
| ✓ verde, mas `0 row(s) affected` | O comando rodou, mas nenhum registro tinha aquele id. |
