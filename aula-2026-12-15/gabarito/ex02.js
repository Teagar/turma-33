/*
 * Gabarito — Exercício 02: Cadastrando Filmes (Create)
 * Nível 1 — Iniciante
 */

const filmes = [];

function cadastrar(titulo, ano) {
  const filme = { titulo: titulo, ano: ano };
  filmes.push(filme);
  console.log(`Cadastrado: ${titulo} (${ano})`);
}

function listar() {
  console.log("--- Meus filmes ---");
  filmes.forEach((filme, indice) => {
    console.log(`${indice + 1}. ${filme.titulo} - ${filme.ano}`);
  });
  console.log(`${filmes.length} filmes na lista`);
}

cadastrar("Toy Story", 1995);
cadastrar("Up", 2009);
cadastrar("Divertida Mente", 2015);
listar();
