/*
 * Exercício 08 — Academia Coude (CRUD completo com id)
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Monte as 4 operações do CRUD para os alunos da academia:
 * - cadastrar(nome, plano) — CREATE: cria o aluno com o id da vez
 *   (proximoId), coloca no array e soma 1 no proximoId;
 * - listar() — READ: cabeçalho "--- Alunos ---" e cada aluno como
 *   "#id nome - plano" (ou "Nenhum aluno cadastrado");
 * - trocarPlano(id, novoPlano) — UPDATE: muda o plano do aluno;
 * - remover(id) — DELETE: tira o aluno do array.
 * Quando o id não existir, trocarPlano e remover mostram "Aluno #id não encontrado".
 *
 * Saída esperada:
 *   #1 Ana cadastrado no plano mensal
 *   #2 Bruno cadastrado no plano anual
 *   #3 Carla cadastrado no plano mensal
 *   --- Alunos ---
 *   #1 Ana - mensal
 *   #2 Bruno - anual
 *   #3 Carla - mensal
 *   #2 Bruno: anual → trimestral
 *   Aluno #9 não encontrado
 *   #1 Ana removido
 *   Aluno #7 não encontrado
 *   #4 Diego cadastrado no plano mensal
 *   --- Alunos ---
 *   #2 Bruno - trimestral
 *   #3 Carla - mensal
 *   #4 Diego - mensal
 *
 * Restrições:
 * - Ache o aluno pelo id com find; remova com filter.
 * - Repare: depois de remover a Ana (#1), o Diego recebe o #4, e não o #3.
 *   Por que seria um problema usar alunos.length + 1 como id?
 *   Responda num comentário.
 * - Use os textos da saída esperada exatamente como estão.
 */

let alunos = [];
let proximoId = 1;

// CREATE


// READ


// UPDATE


// DELETE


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
