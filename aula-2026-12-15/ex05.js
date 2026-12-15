/*
 * Exercício 05 — Trocou de Número (Update)
 * Nível 2 — Básico
 *
 * Enunciado:
 * Crie a função atualizarTelefone(nome, novoTelefone):
 * - ache o contato pelo nome;
 * - se não achar, mostre "Nome não está na agenda";
 * - se achar, troque o telefone DENTRO do objeto e mostre
 *   "Nome: telefone antigo → telefone novo".
 * A função listar já está pronta.
 *
 * Saída esperada:
 *   Ana: (11) 91234-5678
 *   Bruno: (21) 99876-5432
 *   Carla: (31) 98765-4321
 *   ---
 *   Bruno: (21) 99876-5432 → (21) 90000-1111
 *   Diego não está na agenda
 *   ---
 *   Ana: (11) 91234-5678
 *   Bruno: (21) 90000-1111
 *   Carla: (31) 98765-4321
 *
 * Restrições:
 * - Use find para achar o contato.
 * - Guarde o telefone antigo numa variável ANTES de trocar.
 * - Não crie um contato novo: altere o objeto que o find devolveu.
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

// Crie a função atualizarTelefone aqui


listar();
console.log("---");
atualizarTelefone("Bruno", "(21) 90000-1111");
atualizarTelefone("Diego", "(41) 95555-2222");
console.log("---");
listar();
