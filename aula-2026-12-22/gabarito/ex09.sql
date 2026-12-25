-- Gabarito — Exercício 09: Em ordem
-- Nível 3 — Intermediário

USE petshop;
SELECT nome, peso_g FROM pets ORDER BY peso_g DESC;
SELECT nome, nascimento FROM pets ORDER BY nascimento;
-- No MySQL, o NULL conta como "menor que tudo": vem primeiro na ordem normal
-- e por último com DESC.
