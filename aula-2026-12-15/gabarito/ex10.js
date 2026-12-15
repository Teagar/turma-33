/*
 * Gabarito — Exercício 10: Controle de Gastos do Mês (Desafio)
 * Nível 3 — Intermediário
 */

let gastos = [];
let proximoId = 1;
const categorias = ["mercado", "transporte", "lazer"];

// CREATE
function adicionar(descricao, valor, categoria) {
  if (descricao.trim() === "") {
    console.log("Erro: descreva o gasto");
    return;
  }
  if (valor <= 0) {
    console.log(`Erro: valor inválido em "${descricao}"`);
    return;
  }
  const categoriaExiste = categorias.find((item) => item === categoria);
  if (categoriaExiste === undefined) {
    console.log(`Erro: a categoria "${categoria}" não existe`);
    return;
  }
  gastos.push({ id: proximoId, descricao: descricao.trim(), valor: valor, categoria: categoria });
  proximoId += 1;
}

// READ: recebe a lista, então serve para todos os gastos ou só uma parte
function listar(lista) {
  let total = 0;
  lista.forEach((gasto) => {
    console.log(`#${gasto.id} ${gasto.descricao} - R$ ${gasto.valor} (${gasto.categoria})`);
    total += gasto.valor;
  });
  console.log(`Total: R$ ${total}`);
}

function daCategoria(categoria) {
  return gastos.filter((gasto) => gasto.categoria === categoria);
}

// UPDATE
function editar(id, novaDescricao, novoValor) {
  const gasto = gastos.find((item) => item.id === id);
  if (gasto === undefined) {
    console.log(`Gasto #${id} não encontrado`);
    return;
  }
  gasto.descricao = novaDescricao;
  gasto.valor = novoValor;
  console.log(`Editado: #${id} ${novaDescricao} - R$ ${novoValor}`);
}

// DELETE
function remover(id) {
  const gasto = gastos.find((item) => item.id === id);
  if (gasto === undefined) {
    console.log(`Gasto #${id} não encontrado`);
    return;
  }
  gastos = gastos.filter((item) => item.id !== id);
  console.log(`Removido: #${id} ${gasto.descricao}`);
}

// RESUMO
function resumo() {
  console.log("=== Resumo do mês ===");
  categorias.forEach((categoria) => {
    let soma = 0;
    daCategoria(categoria).forEach((gasto) => {
      soma += gasto.valor;
    });
    console.log(`${categoria}: R$ ${soma}`);
  });
  let maior = gastos[0];
  gastos.forEach((gasto) => {
    if (gasto.valor > maior.valor) {
      maior = gasto;
    }
  });
  console.log(`Maior gasto: ${maior.descricao} (R$ ${maior.valor})`);
  const descricoes = gastos.map((gasto) => gasto.descricao.toUpperCase());
  console.log(descricoes);
}

adicionar("Feira", 120, "mercado");
adicionar("Ônibus", 50, "transporte");
adicionar("Cinema", 40, "lazer");
adicionar("Açougue", 80, "mercado");
adicionar("   ", 10, "lazer");
adicionar("Uber", 0, "transporte");
adicionar("Remédio", 35, "saúde");
listar(gastos);
console.log("---");
editar(2, "Passe do mês", 150);
editar(9, "Pizza", 60);
remover(3);
remover(3);
console.log("--- Só mercado ---");
listar(daCategoria("mercado"));
resumo();
