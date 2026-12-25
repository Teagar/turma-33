-- Gabarito — Exercício 07: Só os cachorros
-- Nível 2 — Básico

USE petshop;
SELECT nome, raca FROM pets WHERE especie = 'cachorro';
SELECT nome, especie FROM pets WHERE nome = 'luna';
-- Achou porque a comparação de texto do MySQL, do jeito que ele vem configurado,
-- não diferencia maiúsculas de minúsculas.
