-- Gabarito — Exercício 10: O balcão do pet shop (desafio)
-- Nível 3 — Intermediário

USE petshop;
SELECT nome, preco FROM servicos WHERE preco <= 60 ORDER BY preco;
SELECT nome, duracao_min FROM servicos ORDER BY duracao_min DESC;
SELECT nome, preco FROM servicos WHERE duracao_min IS NULL;
SELECT nome, nascimento FROM pets WHERE especie = 'gato' ORDER BY nascimento;
