/*
 * Gabarito — Exercício 08: Academia Coude (CRUD completo com id)
 * Nível 3 — Intermediário
 */

let alunos = [];
let proximoId = 1;

// CREATE
function cadastrar(nome, plano) {
  const aluno = { id: proximoId, nome: nome, plano: plano };
  alunos.push(aluno);
  console.log(`#${aluno.id} ${nome} cadastrado no plano ${plano}`);
  proximoId += 1;
}

// READ
function listar() {
  console.log("--- Alunos ---");
  if (alunos.length === 0) {
    console.log("Nenhum aluno cadastrado");
    return;
  }
  alunos.forEach((aluno) => {
    console.log(`#${aluno.id} ${aluno.nome} - ${aluno.plano}`);
  });
}

// UPDATE
function trocarPlano(id, novoPlano) {
  const aluno = alunos.find((item) => item.id === id);
  if (aluno === undefined) {
    console.log(`Aluno #${id} não encontrado`);
    return;
  }
  console.log(`#${id} ${aluno.nome}: ${aluno.plano} → ${novoPlano}`);
  aluno.plano = novoPlano;
}

// DELETE
function remover(id) {
  const aluno = alunos.find((item) => item.id === id);
  if (aluno === undefined) {
    console.log(`Aluno #${id} não encontrado`);
    return;
  }
  alunos = alunos.filter((item) => item.id !== id);
  console.log(`#${id} ${aluno.nome} removido`);
}

cadastrar("Ana", "mensal");
cadastrar("Bruno", "anual");
cadastrar("Carla", "mensal");
listar();
trocarPlano(2, "trimestral");
trocarPlano(9, "anual");
remover(1);
remover(7);
cadastrar("Diego", "mensal");
listar();
