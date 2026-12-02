/*
 * Gabarito — Exercício 19: A Biblioteca
 * Nível 3 — Intermediário
 */

const livros = [
  { titulo: "Vidas Secas",            autor: "Graciliano Ramos",        ano: 1938, disponivel: true  },
  { titulo: "A Hora da Estrela",      autor: "Clarice Lispector",       ano: 1977, disponivel: false },
  { titulo: "O Quinze",               autor: "Rachel de Queiroz",       ano: 1930, disponivel: true  },
  { titulo: "Grande Sertão: Veredas", autor: "Guimarães Rosa",          ano: 1956, disponivel: true  },
  { titulo: "Quarto de Despejo",      autor: "Carolina Maria de Jesus", ano: 1960, disponivel: false },
];

// a) Títulos dos livros disponíveis
const disponiveis = livros
  .filter((livro) => livro.disponivel === true)
  .map((livro) => livro.titulo);
console.log(disponiveis); // [ 'Vidas Secas', 'O Quinze', 'Grande Sertão: Veredas' ]

// b) Quantos estão emprestados
const emprestados = livros.filter((livro) => livro.disponivel === false);
console.log(`Emprestados: ${emprestados.length}`); // Emprestados: 2

// c) Função que busca pelo autor
function buscarPorAutor(autor) {
  const livro = livros.find((item) => item.autor === autor);

  if (livro === undefined) {
    console.log(`Nenhum livro de ${autor}`);
  } else if (livro.disponivel === true) {
    console.log(`${livro.titulo} (${livro.ano}): disponível`);
  } else {
    console.log(`${livro.titulo} (${livro.ano}): emprestado`);
  }
}

buscarPorAutor("Clarice Lispector"); // A Hora da Estrela (1977): emprestado
buscarPorAutor("Graciliano Ramos");  // Vidas Secas (1938): disponível
buscarPorAutor("Jorge Amado");       // Nenhum livro de Jorge Amado
