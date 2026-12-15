/*
 * Gabarito — Exercício 01: A Agenda de Contatos (Read)
 * Nível 1 — Iniciante
 */

const contatos = [
  { nome: "Ana",   telefone: "(11) 91234-5678", cidade: "São Paulo" },
  { nome: "Bruno", telefone: "(21) 99876-5432", cidade: "Rio de Janeiro" },
  { nome: "Carla", telefone: "(31) 98765-4321", cidade: "Belo Horizonte" },
];

function listar(lista) {
  if (lista.length === 0) {
    console.log("Nenhum contato cadastrado");
    return;
  }
  lista.forEach((contato, indice) => {
    console.log(`${indice + 1}. ${contato.nome} - ${contato.telefone} (${contato.cidade})`);
  });
  console.log(`Total: ${lista.length} contatos`);
}

listar(contatos);
listar([]);
