-- Exercício 06 — Caça ao erro: os serviços
-- Nível 2 — Básico
--
-- Enunciado:
-- Cada um destes 5 INSERTs tem UM erro. Rode, leia a mensagem e corrija.
--
-- ATENÇÃO, igual na aula: o Workbench para no primeiro erro. Quando um INSERT
-- der certo, COMENTE a linha dele (coloque -- na frente) antes de rodar de novo.
-- Senão ele cadastra de novo e dá erro de duplicado, porque o nome do serviço
-- é UNIQUE.
--
-- A Tosa dura 90 minutos. O terceiro é o "Corte de unha", que custa R$ 25
-- e não tem duração.
-- Depois de corrigir os 5, cadastre mais 3 serviços num INSERT só:
-- Banho e tosa (R$ 110, 150 min), Hidratação (R$ 45, 40 min) e
-- Vacina (R$ 90, 15 min). Mostre todos.
--
-- As mensagens que vão aparecer no Output, uma de cada vez
-- (o Workbench para no primeiro erro: corrija e execute de novo):
-- Error Code: 1054. Unknown column 'Banho' in 'field list'
-- Error Code: 1136. Column count doesn't match value count at row 1
-- Error Code: 1364. Field 'nome' doesn't have a default value
-- Error Code: 1146. Table 'petshop.servico' doesn't exist
-- Error Code: 1062. Duplicate entry 'Banho' for key 'servicos.nome'
--
-- Saída esperada no final:
-- +----+---------------+-------+-------------+
-- | id | nome          | preco | duracao_min |
-- +----+---------------+-------+-------------+
-- |  1 | Banho         |    50 |          60 |
-- |  2 | Tosa          |    70 |          90 |
-- |  3 | Corte de unha |    25 |        NULL |
-- |  4 | Consulta      |   120 |          30 |
-- |  5 | Banho e tosa  |   110 |         150 |
-- |  6 | Hidratação    |    45 |          40 |
-- |  7 | Vacina        |    90 |          15 |
-- +----+---------------+-------+-------------+

USE petshop;
INSERT INTO servicos (nome, preco, duracao_min) VALUES (Banho, 50, 60);
INSERT INTO servicos (nome, preco, duracao_min) VALUES ('Tosa', 70);
INSERT INTO servicos (preco) VALUES (25);
INSERT INTO servico (nome, preco, duracao_min) VALUES ('Consulta', 120, 30);
INSERT INTO servicos (nome, preco, duracao_min) VALUES ('Banho', 55, 60);
