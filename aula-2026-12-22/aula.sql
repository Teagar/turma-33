-- Sistema de Alunos da Coude: o banco das aulas de 21 e 22/12/2026
--
-- Na aula, cada comando foi executado UMA vez, um bloco de cada vez
-- (o que já rodou a gente apagava ou comentava, para não dar erro de "já existe").
-- Este arquivo junta tudo e começa com DROP: executar tudo (Ctrl+Shift+Enter)
-- apaga o banco e refaz do zero, então ele pode ser executado quantas vezes quiser.

-- ===== 1. BANCO =====
DROP SCHEMA IF EXISTS escola;
CREATE SCHEMA IF NOT EXISTS escola;
USE escola;

-- ===== 2. TABELAS =====
CREATE TABLE IF NOT EXISTS alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  cidade VARCHAR(50),
  nascimento DATE
);
DESCRIBE alunos;

-- ===== 3. DADOS =====
INSERT INTO alunos (nome, email, cidade, nascimento) VALUES
  ('Lucas Pereira', 'lucas@email.com',  'Salvador',         '2004-05-15'),
  ('Marina Alves',  'marina@email.com', 'Camaçari',         '1999-03-08'),
  ('Pedro Santos',  'pedro@email.com',  'Salvador',         '2006-06-21'),
  ('Júlia Ramos',   'julia@email.com',  'Lauro de Freitas', '2001-10-02'),
  ('Renata Dias',   'renata@email.com', 'Feira de Santana', '1988-09-12');

-- Só nome e e-mail: cidade e nascimento ficam NULL
INSERT INTO alunos (nome, email) VALUES ('Caio Moreira', 'caio@email.com');

-- ===== 4. CONSULTAS =====
SELECT * FROM alunos;
SELECT nome, cidade FROM alunos;
SELECT nome, cidade FROM alunos WHERE cidade = 'Salvador';
SELECT nome, nascimento FROM alunos WHERE nascimento >= '2005-01-01';
SELECT nome, cidade FROM alunos ORDER BY nome;
SELECT nome, cidade FROM alunos ORDER BY nome DESC;
SELECT id, nome FROM alunos WHERE cidade IS NULL;

-- ===== 5. ATUALIZAR E APAGAR (sempre pelo id) =====
-- O Caio (id 6) mandou a cidade e o nascimento
UPDATE alunos
SET cidade = 'Feira de Santana', nascimento = '2003-05-10'
WHERE id = 6;
SELECT * FROM alunos;

-- O Caio (id 6) saiu da escola
DELETE FROM alunos WHERE id = 6;

-- Aluna nova: ganha o id 7. O 6 não volta.
INSERT INTO alunos (nome, email) VALUES ('Bianca Moura', 'bianca@email.com');
SELECT * FROM alunos;
