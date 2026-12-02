/*
 * Exercício 12 — Caça ao Erro: O map que Devolve undefined
 * Nível 2 — Básico
 *
 * Enunciado:
 * O código abaixo deveria criar um array só com os nomes dos alunos,
 * mas aparece [ undefined, undefined, undefined ].
 * 1. Rode o arquivo e veja a saída.
 * 2. Explique, num comentário, POR QUÊ.
 * 3. Corrija de DUAS formas:
 *    a) tirando as chaves da arrow function;
 *    b) mantendo as chaves.
 *
 * Saída esperada (depois de corrigir, uma linha para cada forma):
 *   [ 'Ana', 'Bruno', 'Carla' ]
 *   [ 'Ana', 'Bruno', 'Carla' ]
 *
 * Dica: é o mesmo problema do aquecimento da aula, só que com map.
 */

const alunos = [
  { nome: "Ana",   nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carla", nota: 7 },
];

const nomes = alunos.map((aluno) => { aluno.nome; });
console.log(nomes);

// Por que deu undefined?

