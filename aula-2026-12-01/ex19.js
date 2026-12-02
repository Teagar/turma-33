/*
 * Exercício 19 — A Biblioteca
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * a) Mostre um array com os títulos dos livros disponíveis.
 * b) Mostre quantos livros estão emprestados (disponivel é false).
 * c) Crie a função buscarPorAutor(autor), que usa find para achar o livro do autor e:
 *    - se não achar, mostra "Nenhum livro de Autor";
 *    - se achar e estiver disponível, mostra "Título (ano): disponível";
 *    - se achar e estiver emprestado, mostra "Título (ano): emprestado".
 *    Chame a função para "Clarice Lispector", "Graciliano Ramos" e "Jorge Amado".
 *
 * Saída esperada:
 *   [ 'Vidas Secas', 'O Quinze', 'Grande Sertão: Veredas' ]
 *   Emprestados: 2
 *   A Hora da Estrela (1977): emprestado
 *   Vidas Secas (1938): disponível
 *   Nenhum livro de Jorge Amado
 */

const livros = [
  { titulo: "Vidas Secas",            autor: "Graciliano Ramos",        ano: 1938, disponivel: true  },
  { titulo: "A Hora da Estrela",      autor: "Clarice Lispector",       ano: 1977, disponivel: false },
  { titulo: "O Quinze",               autor: "Rachel de Queiroz",       ano: 1930, disponivel: true  },
  { titulo: "Grande Sertão: Veredas", autor: "Guimarães Rosa",          ano: 1956, disponivel: true  },
  { titulo: "Quarto de Despejo",      autor: "Carolina Maria de Jesus", ano: 1960, disponivel: false },
];

