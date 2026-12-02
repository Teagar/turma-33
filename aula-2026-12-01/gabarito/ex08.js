/*
 * Gabarito — Exercício 08: Lista de Tarefas
 * Nível 2 — Básico
 */

const tarefas = [
  { titulo: "Estudar objetos",             feita: true  },
  { titulo: "Lavar a louça",               feita: false },
  { titulo: "Fazer a lista de JavaScript", feita: false },
  { titulo: "Passear com o cachorro",      feita: true  },
];

tarefas.forEach((tarefa) => {
  if (tarefa.feita === true) {
    console.log(`[x] ${tarefa.titulo}`);
  } else {
    console.log(`[ ] ${tarefa.titulo}`);
  }
});
// [x] Estudar objetos
// [ ] Lavar a louça
// [ ] Fazer a lista de JavaScript
// [x] Passear com o cachorro
