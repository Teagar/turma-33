-- Gabarito — Exercício 02: A tabela de pets
-- Nível 1 — Iniciante

USE petshop;
CREATE TABLE pets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL,
  especie VARCHAR(20) NOT NULL,
  raca VARCHAR(50),
  nascimento DATE,
  peso_g INT
);
DESCRIBE pets;
