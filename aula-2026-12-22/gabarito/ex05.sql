-- Gabarito — Exercício 05: Chegou todo mundo
-- Nível 2 — Básico

USE petshop;
INSERT INTO pets (nome, especie, raca, nascimento, peso_g) VALUES
  ('Mel',    'gato',     'Siamês',  '2021-02-14', 4200),
  ('Paçoca', 'cachorro', NULL,      '2022-08-01', 12800),
  ('Nemo',   'peixe',    'Palhaço', '2024-01-20', 50),
  ('Luna',   'gato',     'Persa',   '2020-11-30', 5100),
  ('Bidu',   'cachorro', 'Poodle',  '2023-03-03', 7400);
INSERT INTO pets (nome, especie) VALUES ('Piu', 'pássaro');
SELECT * FROM pets;
