/*
 * Gabarito — Exercício 03: Caça ao Erro: O Cadastro que Sumiu
 * Nível 1 — Iniciante
 *
 * O erro: a linha "const pets = [];" DENTRO da função criava um array novo
 * a cada cadastro. O push ia para esse array de dentro, que some quando a
 * função termina. O array de fora (o que o listar mostra) ficava vazio.
 * Correção: apagar a linha de dentro e usar o array de fora.
 */

const pets = [];

function cadastrar(nome, especie) {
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
