/*
 * Exercício 07 — Caça ao Erro: A Tarefa que Não Saía
 * Nível 2 — Básico
 *
 * Enunciado:
 * Este código tem DOIS erros de propósito, um escondido atrás do outro.
 * Rode antes de mexer!
 * 1. O programa diz "Tarefa 3 removida", mas a tarefa 3 continua na lista.
 *    Não aparece nenhuma mensagem de erro. Descubra por que e corrija.
 * 2. Depois de corrigir o primeiro, rode de novo: agora aparece um erro
 *    no terminal. Leia a mensagem e corrija também.
 *
 * Saída esperada:
 *   Tarefa 3 removida
 *   [x] 1. Estudar filter
 *   [ ] 2. Fazer a lista
 *
 * Restrições:
 * - Escreva num comentário, com suas palavras, qual era cada erro.
 * - Dica do erro 1: o filter muda o array original ou devolve um array novo?
 * - Dica do erro 2: traduza a mensagem do terminal.
 */

const tarefas = [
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
  tarefas.filter((tarefa) => tarefa.id !== id);
  console.log(`Tarefa ${id} removida`);
}

remover(3);
listar();
