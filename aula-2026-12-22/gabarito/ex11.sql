-- Gabarito — Exercício 11: Atualizando as fichas
-- Nível 3 — Intermediário

USE petshop;
SELECT id, nome FROM pets WHERE nascimento IS NULL;
UPDATE pets SET nascimento = '2025-06-01', peso_g = 30 WHERE id = 7;
UPDATE pets SET raca = 'Vira-lata' WHERE id = 3;
UPDATE pets SET peso_g = 30800 WHERE id = 1;
UPDATE servicos SET duracao_min = 20 WHERE id = 3;
SELECT * FROM pets;
SELECT * FROM servicos;
