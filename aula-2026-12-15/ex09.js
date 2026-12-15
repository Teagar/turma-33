/*
 * Exercício 09 — Biblioteca sem Bagunça (CRUD com validação)
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Monte o CRUD da biblioteca. Só que agora o cadastro tem regras:
 * - cadastrar(codigo, titulo, quantidade) — CREATE, recusa o livro se:
 *   * o título estiver vazio (ou só com espaços);
 *   * a quantidade for menor que 1;
 *   * o código já for de outro livro.
 *   Quando der certo, guarda o título SEM os espaços das pontas.
 * - listar() — READ: "[código] título - N na estante", ou "ESGOTADO" se for 0;
 * - emprestar(codigo) — UPDATE: tira 1 da quantidade. Não pode passar de 0!
 * - remover(codigo) — DELETE.
 * Livro que não existe: "Livro N não existe".
 *
 * Saída esperada:
 *   Cadastrado: [101] Dom Casmurro
 *   Cadastrado: [102] O Pequeno Príncipe
 *   Erro: o título não pode ficar vazio
 *   Erro: "Capitães da Areia" precisa de pelo menos 1 exemplar
 *   Erro: o código 101 já é do livro "Dom Casmurro"
 *   --- Acervo ---
 *   [101] Dom Casmurro - 2 na estante
 *   [102] O Pequeno Príncipe - 1 na estante
 *   Emprestado: "O Pequeno Príncipe" (restam 0)
 *   Sem exemplares de "O Pequeno Príncipe"
 *   Livro 555 não existe
 *   Removido: "Dom Casmurro"
 *   --- Acervo ---
 *   [102] O Pequeno Príncipe - ESGOTADO
 *
 * Restrições:
 * - Crie também uma função buscar(codigo) que devolve o livro (com find)
 *   e use ela no cadastrar, no emprestar e no remover.
 * - Cada regra é um if com return: a primeira que falhar mostra o erro e para.
 * - Use trim para o título.
 */

let livros = [];

// buscar


// CREATE


// READ


// UPDATE


// DELETE


cadastrar(101, "Dom Casmurro", 2);
cadastrar(102, "  O Pequeno Príncipe  ", 1);
cadastrar(103, "   ", 3);
cadastrar(104, "Capitães da Areia", 0);
cadastrar(101, "O Alquimista", 1);
listar();
emprestar(102);
emprestar(102);
emprestar(555);
remover(101);
listar();
