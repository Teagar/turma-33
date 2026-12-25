-- Gabarito — Exercício 04: O primeiro cliente
-- Nível 2 — Básico

USE petshop;
INSERT INTO pets (nome, especie, raca, nascimento, peso_g)
VALUES ('Thor', 'cachorro', 'Labrador', '2019-05-10', 32500);
SELECT * FROM pets;
