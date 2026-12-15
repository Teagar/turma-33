/*
 * Gabarito — Exercício 09: Biblioteca sem Bagunça (CRUD com validação)
 * Nível 3 — Intermediário
 */

let livros = [];

function buscar(codigo) {
  return livros.find((livro) => livro.codigo === codigo);
}

// CREATE com validação: cada regra que falha mostra o erro e para a função
function cadastrar(codigo, titulo, quantidade) {
  if (titulo.trim() === "") {
    console.log("Erro: o título não pode ficar vazio");
    return;
  }
  if (quantidade < 1) {
    console.log(`Erro: "${titulo}" precisa de pelo menos 1 exemplar`);
    return;
  }
  const existente = buscar(codigo);
  if (existente !== undefined) {
    console.log(`Erro: o código ${codigo} já é do livro "${existente.titulo}"`);
    return;
  }
  livros.push({ codigo: codigo, titulo: titulo.trim(), quantidade: quantidade });
  console.log(`Cadastrado: [${codigo}] ${titulo.trim()}`);
}

// READ
function listar() {
  console.log("--- Acervo ---");
  livros.forEach((livro) => {
    if (livro.quantidade === 0) {
      console.log(`[${livro.codigo}] ${livro.titulo} - ESGOTADO`);
    } else {
      console.log(`[${livro.codigo}] ${livro.titulo} - ${livro.quantidade} na estante`);
    }
  });
}

// UPDATE
function emprestar(codigo) {
  const livro = buscar(codigo);
  if (livro === undefined) {
    console.log(`Livro ${codigo} não existe`);
    return;
  }
  if (livro.quantidade === 0) {
    console.log(`Sem exemplares de "${livro.titulo}"`);
    return;
  }
  livro.quantidade = livro.quantidade - 1;
  console.log(`Emprestado: "${livro.titulo}" (restam ${livro.quantidade})`);
}

// DELETE
function remover(codigo) {
  const livro = buscar(codigo);
  if (livro === undefined) {
    console.log(`Livro ${codigo} não existe`);
    return;
  }
  livros = livros.filter((item) => item.codigo !== codigo);
  console.log(`Removido: "${livro.titulo}"`);
}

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
