/*
 * Gabarito — Exercício 07: Caça ao Erro: A Tarefa que Não Saía
 * Nível 2 — Básico
 *
 * Erro 1 (escondido, sem mensagem): o filter NÃO muda o array original.
 * Ele devolve um array NOVO, e esse array novo era jogado fora.
 * Correção: guardar o resultado → tarefas = tarefas.filter(...)
 *
 * Erro 2 (aparece depois de corrigir o 1):
 * TypeError: Assignment to constant variable.
 * O array era const, e const não pode receber outro valor.
 * Correção: trocar const por let na criação do array.
 */

let tarefas = [
  { id: 1, titulo: "Estudar filter", feita: true  },
  { id: 2, titulo: "Fazer a lista",  feita: false },
  { id: 3, titulo: "Lavar a louça",  feita: true  },
];

function listar() {
  tarefas.forEach((tarefa) => {
    if (tarefa.feita === true) {
      console.log(`[x] ${tarefa.id}. ${tarefa.titulo}`);
    } else {
      console.log(`[ ] ${tarefa.id}. ${tarefa.titulo}`);
    }
  });
}

function remover(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  console.log(`Tarefa ${id} removida`);
}

remover(3);
listar();
