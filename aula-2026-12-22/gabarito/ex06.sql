-- Gabarito — Exercício 06: Caça ao erro: os serviços
-- Nível 2 — Básico

USE petshop;
-- 1: texto sem aspas vira nome de coluna
INSERT INTO servicos (nome, preco, duracao_min) VALUES ('Banho', 50, 60);
-- 2: 3 colunas, mas só 2 valores (faltou a duração: 90)
INSERT INTO servicos (nome, preco, duracao_min) VALUES ('Tosa', 70, 90);
-- 3: nome é NOT NULL, não pode ficar de fora
INSERT INTO servicos (nome, preco) VALUES ('Corte de unha', 25);
-- 4: a tabela se chama servicos, com s
INSERT INTO servicos (nome, preco, duracao_min) VALUES ('Consulta', 120, 30);
-- 5: o Banho já estava cadastrado (o nome é UNIQUE): essa linha sai
INSERT INTO servicos (nome, preco, duracao_min) VALUES
  ('Banho e tosa', 110, 150),
  ('Hidratação',    45, 40),
  ('Vacina',        90, 15);
SELECT * FROM servicos;
