/*
 * Exercício 03 — Caça ao Erro: O Cadastro que Sumiu
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * Este código tem um erro de propósito. Rode antes de mexer!
 * Os três pets aparecem como cadastrados, mas a lista sai vazia
 * e o total é 0. Não aparece nenhuma mensagem de erro.
 * Descubra por que e corrija mudando o mínimo possível.
 *
 * Saída esperada:
 *   Rex cadastrado!
 *   Mimi cadastrado!
 *   Nemo cadastrado!
 *   - Rex (cachorro)
 *   - Mimi (gato)
 *   - Nemo (peixe)
 *   3 pets cadastrados
 *
 * Restrições:
 * - Escreva num comentário, com suas palavras, qual era o erro.
 * - Dica: quantos arrays chamados pets existem neste arquivo?
 */

const pets = [];

function cadastrar(nome, especie) {
  const pets = [];
  pets.push({ nome: nome, especie: especie });
  console.log(`${nome} cadastrado!`);
}

function listar() {
  pets.forEach((pet) => {
    console.log(`- ${pet.nome} (${pet.especie})`);
  });
  console.log(`${pets.length} pets cadastrados`);
}

cadastrar("Rex", "cachorro");
cadastrar("Mimi", "gato");
cadastrar("Nemo", "peixe");
listar();
