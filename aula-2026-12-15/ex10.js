/*
 * Exercício 10 — Controle de Gastos do Mês (Desafio)
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Monte um sistema completo de gastos, juntando tudo da lista:
 * - adicionar(descricao, valor, categoria) — CREATE com id automático.
 *   Recusa: descrição vazia ("Erro: descreva o gasto"), valor 0 ou negativo
 *   e categoria que não está no array categorias.
 * - listar(lista) — READ: recebe UM ARRAY e mostra cada gasto e o total.
 *   Assim a mesma função serve para todos os gastos ou só para uma parte.
 * - daCategoria(categoria): DEVOLVE só os gastos daquela categoria.
 * - editar(id, novaDescricao, novoValor) — UPDATE.
 * - remover(id) — DELETE.
 * - resumo(): o total de cada categoria (inclusive as que ficaram em 0),
 *   o maior gasto e um array com as descrições em MAIÚSCULAS.
 *
 * Saída esperada:
 *   Erro: descreva o gasto
 *   Erro: valor inválido em "Uber"
 *   Erro: a categoria "saúde" não existe
 *   #1 Feira - R$ 120 (mercado)
 *   #2 Ônibus - R$ 50 (transporte)
 *   #3 Cinema - R$ 40 (lazer)
 *   #4 Açougue - R$ 80 (mercado)
 *   Total: R$ 290
 *   ---
 *   Editado: #2 Passe do mês - R$ 150
 *   Gasto #9 não encontrado
 *   Removido: #3 Cinema
 *   Gasto #3 não encontrado
 *   --- Só mercado ---
 *   #1 Feira - R$ 120 (mercado)
 *   #4 Açougue - R$ 80 (mercado)
 *   Total: R$ 200
 *   === Resumo do mês ===
 *   mercado: R$ 200
 *   transporte: R$ 150
 *   lazer: R$ 0
 *   Maior gasto: Passe do mês (R$ 150)
 *   [ 'FEIRA', 'PASSE DO MÊS', 'AÇOUGUE' ]
 *
 * Restrições:
 * - Só valem as ferramentas das listas anteriores: forEach, map, filter, find,
 *   push, if, objetos e funções. Nada de reduce, join ou sort.
 * - O "Só mercado" é listar(daCategoria("mercado")): função dentro de função.
 * - O maior gasto: comece com o primeiro do array e troque sempre que achar
 *   um maior (forEach + if).
 * - A categoria existe? Procure ela no array categorias com find.
 */

let gastos = [];
let proximoId = 1;
const categorias = ["mercado", "transporte", "lazer"];

// Crie as funções aqui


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
