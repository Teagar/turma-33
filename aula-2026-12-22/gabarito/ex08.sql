-- Gabarito — Exercício 08: Pesos, datas e quem não tem raça
-- Nível 3 — Intermediário

USE petshop;
SELECT nome, peso_g FROM pets WHERE peso_g > 10000;
SELECT nome, nascimento FROM pets WHERE nascimento >= '2022-01-01';
-- Com "= NULL" não aparece ninguém: o NULL não é igual a nada, nem a outro NULL.
SELECT nome, especie FROM pets WHERE raca IS NULL;
