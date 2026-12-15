/*
 * Exercício 06 — Limpando a Playlist (Delete)
 * Nível 2 — Básico
 *
 * Enunciado:
 * Crie duas funções:
 * - listar(): mostra cada música numerada com a duração e, no final,
 *   quantas músicas são e quantos minutos dão no total;
 * - remover(titulo): se a música não estiver na playlist, mostra
 *   o título entre aspas + "não está na playlist"; se estiver, tira ela
 *   da playlist e mostra "Removida: titulo".
 *
 * Saída esperada:
 *   1. Aquarela (4 min)
 *   2. Garota de Ipanema (5 min)
 *   3. Trem Bala (3 min)
 *   4. Velha Infância (4 min)
 *   4 músicas, 16 minutos
 *   ---
 *   Removida: Trem Bala
 *   "Evidências" não está na playlist
 *   ---
 *   1. Aquarela (4 min)
 *   2. Garota de Ipanema (5 min)
 *   3. Velha Infância (4 min)
 *   3 músicas, 13 minutos
 *
 * Restrições:
 * - Para remover, use filter: ele devolve um array NOVO só com as músicas
 *   que ficam. Guarde esse array novo na própria variável playlist.
 * - Por isso a playlist foi criada com let, e não com const.
 * - Use find antes, só para saber se a música existe.
 * - O total de minutos é um let criado fora do forEach, somado com +=.
 */

let playlist = [
  { titulo: "Aquarela",          minutos: 4 },
  { titulo: "Garota de Ipanema", minutos: 5 },
  { titulo: "Trem Bala",         minutos: 3 },
  { titulo: "Velha Infância",    minutos: 4 },
];

// Crie as funções listar e remover aqui


listar();
console.log("---");
remover("Trem Bala");
remover("Evidências");
console.log("---");
listar();
