-- Gabarito — Exercício 12: Caça ao erro: quem sai e quem muda
-- Nível 3 — Intermediário

USE petshop;
-- 1: sem WHERE, mudaria o preço de TODOS os serviços
UPDATE servicos SET preco = 95 WHERE id = 7;
-- 2: o WHERE tem que ser pela chave (o id)
DELETE FROM pets WHERE id = 4;
-- 3: é DELETE FROM
DELETE FROM pets WHERE id = 6;
INSERT INTO pets (nome, especie, nascimento, peso_g) VALUES ('Pipoca', 'hamster', '2025-10-05', 120);
SELECT * FROM pets;
SELECT nome, preco FROM servicos ORDER BY preco DESC;
