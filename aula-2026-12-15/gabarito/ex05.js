/*
 * Gabarito — Exercício 05: Trocou de Número (Update)
 * Nível 2 — Básico
 */

const contatos = [
  { nome: "Ana",   telefone: "(11) 91234-5678" },
  { nome: "Bruno", telefone: "(21) 99876-5432" },
  { nome: "Carla", telefone: "(31) 98765-4321" },
];

function listar() {
  contatos.forEach((contato) => {
    console.log(`${contato.nome}: ${contato.telefone}`);
  });
}

function atualizarTelefone(nome, novoTelefone) {
  const contato = contatos.find((item) => item.nome === nome);
  if (contato === undefined) {
    console.log(`${nome} não está na agenda`);
    return;
  }
  const antigo = contato.telefone;
  contato.telefone = novoTelefone;
  console.log(`${nome}: ${antigo} → ${novoTelefone}`);
}

listar();
console.log("---");
atualizarTelefone("Bruno", "(21) 90000-1111");
atualizarTelefone("Diego", "(41) 95555-2222");
console.log("---");
listar();
