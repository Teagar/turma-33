-- Exercício 03 — Caça ao erro: a tabela que não nasce
-- Nível 1 — Iniciante
--
-- Enunciado:
-- Este código tem 3 erros de propósito. Rode, leia a mensagem no Output,
-- corrija UM erro e rode de novo. Repita até funcionar.
-- Escreva num comentário (--) qual era cada erro.
--
-- As mensagens que vão aparecer no Output, uma de cada vez
-- (o Workbench para no primeiro erro: corrija e execute de novo):
-- Error Code: 1064. You have an error in your SQL syntax; ... near 'NOT NULL UNIQUE, ...' at line 3
-- Error Code: 1064. You have an error in your SQL syntax; ... near 'duracao_min INT, ...' at line 5
-- Error Code: 1064. You have an error in your SQL syntax; ... near ')' at line 6
--
-- Saída esperada no final:
-- +-------------+-------------+------+-----+---------+----------------+
-- | Field       | Type        | Null | Key | Default | Extra          |
-- +-------------+-------------+------+-----+---------+----------------+
-- | id          | int         | NO   | PRI | NULL    | auto_increment |
-- | nome        | varchar(50) | NO   | UNI | NULL    |                |
-- | preco       | int         | NO   |     | NULL    |                |
-- | duracao_min | int         | YES  |     | NULL    |                |
-- +-------------+-------------+------+-----+---------+----------------+
--
-- Dica:
-- O MySQL mostra o trecho LOGO DEPOIS do erro, e o "at line" conta a partir
-- do CREATE TABLE. O Workbench também marca um X vermelho na linha antes de executar.
-- O preco é em reais inteiros (50, 70...), por isso INT.

USE petshop;
CREATE TABLE servicos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR NOT NULL UNIQUE,
  preco INT NOT NULL
  duracao_min INT,
);
DESCRIBE servicos;
