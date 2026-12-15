/*
 * Exercício 02 — Cadastrando Filmes (Create)
 * Nível 1 — Iniciante
 *
 * Enunciado:
 * Crie duas funções:
 * - cadastrar(titulo, ano): monta um objeto { titulo, ano }, coloca no array
 *   filmes com push e mostra "Cadastrado: titulo (ano)";
 * - listar(): mostra o cabeçalho "--- Meus filmes ---", cada filme numerado
 *   e quantos filmes tem na lista.
 *
 * Saída esperada:
 *   Cadastrado: Toy Story (1995)
 *   Cadastrado: Up (2009)
 *   Cadastrado: Divertida Mente (2015)
 *   --- Meus filmes ---
 *   1. Toy Story - 1995
 *   2. Up - 2009
 *   3. Divertida Mente - 2015
 *   3 filmes na lista
 *
 * Restrições:
 * - O array filmes começa vazio: quem enche ele é o cadastrar.
 * - Monte o objeto com chave: valor (titulo: titulo).
 */

const filmes = [];

// Crie as funções cadastrar e listar aqui


cadastrar("Toy Story", 1995);
cadastrar("Up", 2009);
cadastrar("Divertida Mente", 2015);
listar();
