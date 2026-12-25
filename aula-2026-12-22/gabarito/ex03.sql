-- Gabarito — Exercício 03: Caça ao erro: a tabela que não nasce
-- Nível 1 — Iniciante

USE petshop;
-- Erro 1: VARCHAR sem o tamanho -> VARCHAR(50)
-- Erro 2: faltou a vírgula depois do NOT NULL do preco
-- Erro 3: vírgula sobrando depois da última coluna
CREATE TABLE servicos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL UNIQUE,
  preco INT NOT NULL,
  duracao_min INT
);
DESCRIBE servicos;
