# Guia das Aulas de 21 e 22/12/2026: Banco de Dados com MySQL

Resumo das duas primeiras aulas do módulo de banco de dados, para consulta e estudo. Todo o SQL daqui está em [`aula.sql`](aula.sql), na mesma ordem.

**Para rodar:** abra o `aula.sql` no **MySQL Workbench** (File → Open SQL Script) e execute tudo com `Ctrl+Shift+Enter` (o raio ⚡).

Na aula de 21/12 a gente instalou o **MySQL** e o **MySQL Workbench** e viu a ideia de tabela. Na de 22/12, a gente escreveu SQL de verdade: criar, cadastrar, consultar, alterar e apagar.

> **Ainda não instalou?** Siga o PDF "Material Complementar MySQL Windows" que está no grupo, a partir da página 3.

> **Os nomes dos alunos** deste resumo são inventados. Na aula, usamos os nomes da turma.

---

## 1. Por que um banco de dados?

No JavaScript e no PHP, tudo o que o programa guarda some quando a execução termina ou a página recarrega (lembra dos inscritos do torneio sumindo no F5?). Num sistema de escola, seria como ter que cadastrar todos os alunos de novo a cada login.

O **banco de dados** guarda os dados **de verdade**, no disco do servidor (aqui, o seu próprio computador). Você fecha tudo, desliga o computador, e no outro dia os dados continuam lá.

São dois programas:
- **o servidor MySQL**, que guarda os dados e fica rodando escondido;
- **o MySQL Workbench**, a janela onde a gente escreve os comandos em **SQL**, a língua do banco.

---

## 2. Banco, tabela, coluna e linha

Um array de objetos no JavaScript:

```javascript
let alunos = [
  { id: 1, nome: "Ana",   plano: "mensal" },
  { id: 2, nome: "Bruno", plano: "anual"  },
];
```

é a mesma coisa que uma **tabela**:

```
+----+-------+--------+
| id | nome  | plano  |   ← colunas (os campos)
+----+-------+--------+
|  1 | Ana   | mensal |   ← cada linha é um registro (um objeto)
|  2 | Bruno | anual  |
+----+-------+--------+
```

| No banco | O que é | No JavaScript |
|---|---|---|
| **banco** (no MySQL também se chama **schema**, "esquema") | o conjunto de tabelas | — |
| **tabela** | um tipo de coisa guardada | o array |
| **linha / registro** | uma coisa guardada | um objeto |
| **coluna / campo** | uma informação de cada coisa | uma chave |

E o CRUD que a gente fez com arrays (lista de 15/12) tem um comando para cada letra:

| CRUD | Com array | No SQL |
|---|---|---|
| **C**reate (cadastrar) | `push` | `INSERT` |
| **R**ead (ler) | `forEach` / `find` / `filter` | `SELECT` |
| **U**pdate (alterar) | `find` + trocar a propriedade | `UPDATE` |
| **D**elete (apagar) | `filter` | `DELETE` |

**Antes de criar uma tabela, a gente planeja** o que ela vai guardar. No JavaScript dá para colocar uma chave nova em qualquer objeto; no banco, não: só existem as colunas que você criou.

---

## 3. O Workbench

- Cada aba se chama **Query**, que quer dizer **consulta**. Tudo o que a gente pede ao banco é uma consulta.
- O raio ⚡ (`Ctrl+Shift+Enter`) executa **tudo** o que está na aba. O raio com o cursor ⚡I (`Ctrl+Enter`) executa **só o comando onde está o cursor**.
- Embaixo fica o **Output**: uma linha por comando, com ✓ verde (deu certo) ou ✕ vermelho (deu erro, e a mensagem diz o porquê).
- Aba nova: **File → New Query Tab**. Como na aula, comece a aba nova com `USE escola;`, para garantir que você está no banco certo.

**Comentário** no SQL é `--` (ou `#`). O `//` do JavaScript **não** funciona aqui.

**Boa prática:** palavras do SQL em MAIÚSCULAS (`CREATE`, `SELECT`) e os nossos nomes em minúsculas (`escola`, `alunos`). O MySQL aceita dos dois jeitos, mas assim fica fácil de ler.

E todo comando termina com **ponto e vírgula** `;`.

---

## 4. Criar o banco

```sql
DROP SCHEMA IF EXISTS escola;
CREATE SCHEMA IF NOT EXISTS escola;
USE escola;
```

- **`DROP SCHEMA IF EXISTS escola`**: "apague o banco escola, **se ele existir**". *Dropar* é jogar fora, como dropar um item no Minecraft. ⚠️ O `DROP` apaga tudo, sem lixeira e sem `Ctrl+Z`.
- **`CREATE SCHEMA escola`**: cria o banco. (`CREATE DATABASE` é a mesma coisa.)
- **`USE escola`**: entra no banco. Sem ele, o MySQL não sabe de qual banco você está falando.

**Executou o `CREATE` duas vezes?**
```
Error Code: 1007. Can't create database 'escola'; database exists
```
O banco já foi criado na primeira vez. O que a gente faz no banco **fica feito**: não é como um script do JavaScript, que roda do zero toda vez. Por isso trabalhamos com **consultas**: cada coisa é executada **uma vez**. Duas saídas:
- apagar (ou comentar com `--`) a linha que já rodou; ou
- usar o **`IF NOT EXISTS`**: "crie só se não existir". Aí, em vez do erro, aparece só um **aviso** (warning) no Output.

---

## 5. Criar a tabela

```sql
CREATE TABLE IF NOT EXISTS alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  cidade VARCHAR(50),
  nascimento DATE
);
```

No JavaScript, uma variável aceita qualquer coisa (`let idade = "casa"` funciona). No banco, **cada coluna tem um tipo**, e só entra o que é daquele tipo:

| Pedaço | O que quer dizer |
|---|---|
| `INT` | número inteiro |
| `VARCHAR(100)` | texto de **até** 100 caracteres (o número é obrigatório) |
| `DATE` | data, no formato `'ano-mês-dia'` |
| `AUTO_INCREMENT` | o banco conta sozinho: o primeiro cadastrado ganha o id 1, o segundo o 2… |
| `PRIMARY KEY` | a **chave primária**: o "CPF" do registro. Nome repete, e-mail muda, o id nunca |
| `NOT NULL` | **obrigatório**: não pode ficar vazio |
| `UNIQUE` | **não pode repetir**: dois alunos não podem ter o mesmo e-mail |

- Uma coluna sem `NOT NULL` (como `cidade`) pode ficar sem valor.
- Vírgula depois de cada coluna, **menos a última**. E o parêntese fecha antes do `;`.

**Executou de novo?** `Error Code: 1050. Table 'alunos' already exists`. A mesma história do banco: ou não executa de novo, ou usa `IF NOT EXISTS`.

Para ver a "planta" da tabela:
```sql
DESCRIBE alunos;
```
```
+------------+--------------+------+-----+---------+----------------+
| Field      | Type         | Null | Key | Default | Extra          |
+------------+--------------+------+-----+---------+----------------+
| id         | int          | NO   | PRI | NULL    | auto_increment |
| nome       | varchar(100) | NO   |     | NULL    |                |
| email      | varchar(100) | NO   | UNI | NULL    |                |
| cidade     | varchar(50)  | YES  |     | NULL    |                |
| nascimento | date         | YES  |     | NULL    |                |
+------------+--------------+------+-----+---------+----------------+
```
`Null NO` é obrigatório; `PRI` é a chave primária; `UNI` é o `UNIQUE`.

---

## 6. INSERT: cadastrar (o C)

```sql
INSERT INTO alunos (nome, email, cidade, nascimento) VALUES
  ('Lucas Pereira', 'lucas@email.com',  'Salvador',         '2004-05-15'),
  ('Marina Alves',  'marina@email.com', 'Camaçari',         '1999-03-08'),
  ('Pedro Santos',  'pedro@email.com',  'Salvador',         '2006-06-21'),
  ('Júlia Ramos',   'julia@email.com',  'Lauro de Freitas', '2001-10-02'),
  ('Renata Dias',   'renata@email.com', 'Feira de Santana', '1988-09-12');

INSERT INTO alunos (nome, email) VALUES ('Caio Moreira', 'caio@email.com');
```

- Os primeiros parênteses dizem **quais colunas** você vai preencher; o `VALUES`, **os valores, na mesma ordem**. É parecido com os parâmetros e os argumentos de uma função.
- O `id` não aparece: o `AUTO_INCREMENT` preenche.
- `nome` e `email` são obrigatórios, então sempre aparecem. `cidade` e `nascimento` são opcionais: o Caio ficou sem, e lá aparece `NULL` ("sem valor").
- Texto e data entre **aspas simples**; número sem aspas.
- Vários de uma vez: cada registro nos seus parênteses, separados por vírgula, e o `;` só no fim.
- No Output aparece **`1 row(s) affected`**: cada registro é uma linha.

**Os erros que apareceram na aula:**

| Mensagem | O que aconteceu |
|---|---|
| `Error Code: 1062. Duplicate entry 'lucas@email.com' for key 'alunos.email'` | O `INSERT` foi executado **de novo**, e o e-mail é `UNIQUE`. O que já foi cadastrado não se cadastra outra vez: comente o `INSERT` que já rodou. |
| `Error Code: 1146. Table 'escola.aluno' doesn't exist` | O nome da tabela é `alunos`, com **s**. |
| `Error Code: 1054. Unknown column 'Lucas' in 'field list'` | Texto **sem aspas**: o MySQL achou que `Lucas` era o nome de uma coluna. |

---

## 7. SELECT: consultar (o R)

```sql
SELECT * FROM alunos;
```
```
+----+---------------+------------------+------------------+------------+
| id | nome          | email            | cidade           | nascimento |
+----+---------------+------------------+------------------+------------+
|  1 | Lucas Pereira | lucas@email.com  | Salvador         | 2004-05-15 |
|  2 | Marina Alves  | marina@email.com | Camaçari         | 1999-03-08 |
|  3 | Pedro Santos  | pedro@email.com  | Salvador         | 2006-06-21 |
|  4 | Júlia Ramos   | julia@email.com  | Lauro de Freitas | 2001-10-02 |
|  5 | Renata Dias   | renata@email.com | Feira de Santana | 1988-09-12 |
|  6 | Caio Moreira  | caio@email.com   | NULL             | NULL       |
+----+---------------+------------------+------------------+------------+
```
O `*` quer dizer **tudo**: "selecione todas as colunas da tabela alunos".

**Só algumas colunas:**
```sql
SELECT nome, cidade FROM alunos;
```

**`WHERE`: só quem passa no filtro** (é o `filter` do JavaScript; a comparação é com **um** `=` só):
```sql
SELECT nome, cidade FROM alunos WHERE cidade = 'Salvador';
```
```
+---------------+----------+
| nome          | cidade   |
+---------------+----------+
| Lucas Pereira | Salvador |
| Pedro Santos  | Salvador |
+---------------+----------+
```

Com data também dá para comparar ("quem nasceu de 2005 para cá"):
```sql
SELECT nome, nascimento FROM alunos WHERE nascimento >= '2005-01-01';
```
```
+--------------+------------+
| nome         | nascimento |
+--------------+------------+
| Pedro Santos | 2006-06-21 |
+--------------+------------+
```

**`ORDER BY`: em ordem.** Sozinho, de A a Z (ou do menor para o maior). Com **`DESC`**, ao contrário:
```sql
SELECT nome, cidade FROM alunos ORDER BY nome;
SELECT nome, cidade FROM alunos ORDER BY nome DESC;
```
O primeiro (o segundo mostra a mesma lista de baixo para cima):
```
+---------------+------------------+
| nome          | cidade           |
+---------------+------------------+
| Caio Moreira  | NULL             |
| Júlia Ramos   | Lauro de Freitas |
| Lucas Pereira | Salvador         |
| Marina Alves  | Camaçari         |
| Pedro Santos  | Salvador         |
| Renata Dias   | Feira de Santana |
+---------------+------------------+
```

**Quem está sem cidade? `IS NULL`**, e não `= NULL`:
```sql
SELECT id, nome FROM alunos WHERE cidade = NULL;   -- não volta ninguém!
SELECT id, nome FROM alunos WHERE cidade IS NULL;
```
```
+----+--------------+
| id | nome         |
+----+--------------+
|  6 | Caio Moreira |
+----+--------------+
```
O `NULL` não é igual a nada. Para procurar o "sem valor", é `IS NULL`.

---

## 8. UPDATE: alterar (o U)

O Caio mandou a cidade e o nascimento. Ele já está cadastrado, então não é `INSERT`: é **`UPDATE`**.

```sql
UPDATE alunos
SET cidade = 'Feira de Santana', nascimento = '2003-05-10'
WHERE id = 6;
```

- **`UPDATE alunos`**: alterar na tabela alunos.
- **`SET`**: o que muda. Mais de uma coluna? Separe com vírgula.
- **`WHERE id = 6`**: **em quem**. Pelo **id**, a chave primária, que é o jeito seguro: nome pode repetir, o id não. Para descobrir o id, primeiro um `SELECT` (foi o `IS NULL` de antes).
- Pode quebrar em várias linhas para ficar organizado: o comando só termina no `;`.

⚠️ **O `UPDATE` sem `WHERE` altera TODOS os registros.** `UPDATE alunos SET cidade = 'Salvador';` deixaria todo mundo morando em Salvador. O Workbench vem com uma proteção (o *Safe Updates*) e barra:
```
Error Code: 1175. You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column. To disable safe mode, toggle the option in Preferences -> SQL Editor and reconnect.
```
Em outros programas (o terminal, por exemplo) pode não ter esse aviso. E no banco **não existe `Ctrl+Z`**: o que foi feito, foi feito. Só um **backup** salva.

---

## 9. DELETE: apagar (o D)

```sql
DELETE FROM alunos WHERE id = 6;
```
"Apague **da** tabela alunos o registro de id 6." Mesmo cuidado: sem `WHERE`, apaga **todos**.

E se cadastrar alguém depois?
```sql
INSERT INTO alunos (nome, email) VALUES ('Bianca Moura', 'bianca@email.com');
SELECT * FROM alunos;
```
```
+----+---------------+------------------+------------------+------------+
| id | nome          | email            | cidade           | nascimento |
+----+---------------+------------------+------------------+------------+
|  1 | Lucas Pereira | lucas@email.com  | Salvador         | 2004-05-15 |
|  2 | Marina Alves  | marina@email.com | Camaçari         | 1999-03-08 |
|  3 | Pedro Santos  | pedro@email.com  | Salvador         | 2006-06-21 |
|  4 | Júlia Ramos   | julia@email.com  | Lauro de Freitas | 2001-10-02 |
|  5 | Renata Dias   | renata@email.com | Feira de Santana | 1988-09-12 |
|  7 | Bianca Moura  | bianca@email.com | NULL             | NULL       |
+----+---------------+------------------+------------------+------------+
```
A Bianca ganhou o **7**, não o 6. O id **nunca é reaproveitado**: é o CPF do registro. Se o 6 voltasse, tudo o que era do Caio (notas, pagamentos) ia parecer dela.

---

## Resumo

| Para… | Comando |
|---|---|
| criar / apagar o banco | `CREATE SCHEMA nome;` / `DROP SCHEMA IF EXISTS nome;` |
| entrar no banco | `USE nome;` |
| criar a tabela | `CREATE TABLE nome ( coluna TIPO ..., ... );` |
| ver a planta | `DESCRIBE tabela;` |
| **C** cadastrar | `INSERT INTO tabela (colunas) VALUES (valores);` |
| **R** consultar | `SELECT colunas FROM tabela WHERE condição ORDER BY coluna DESC;` |
| **U** alterar | `UPDATE tabela SET coluna = valor WHERE id = ...;` |
| **D** apagar | `DELETE FROM tabela WHERE id = ...;` |

**As regras de ouro:**
1. Cada comando termina em `;`.
2. O que foi executado **fica feito**: não execute de novo o que já rodou (ou use `IF NOT EXISTS`).
3. `UPDATE` e `DELETE` **sempre com `WHERE` pelo id**.
4. Leia o Output: ✓ ou ✕, e quantas linhas foram afetadas.

---

## Recesso

Sem aula em 28 e 29/12. A volta é na **segunda, 04/01**, com aula na segunda, terça e quarta (04, 05 e 06/01), e de novo na semana seguinte (11, 12 e 13/01), para repor o recesso.

A lista de exercícios do pet shop está no [`README.md`](README.md) desta pasta. Entrega na volta, 04/01.
