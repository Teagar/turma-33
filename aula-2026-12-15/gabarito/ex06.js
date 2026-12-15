/*
 * Gabarito — Exercício 06: Limpando a Playlist (Delete)
 * Nível 2 — Básico
 */

let playlist = [
  { titulo: "Aquarela",       minutos: 4 },
  { titulo: "Garota de Ipanema", minutos: 5 },
  { titulo: "Trem Bala",      minutos: 3 },
  { titulo: "Velha Infância", minutos: 4 },
];

function listar() {
  let total = 0;
  playlist.forEach((musica, indice) => {
    console.log(`${indice + 1}. ${musica.titulo} (${musica.minutos} min)`);
    total += musica.minutos;
  });
  console.log(`${playlist.length} músicas, ${total} minutos`);
}

function remover(titulo) {
  const musica = playlist.find((item) => item.titulo === titulo);
  if (musica === undefined) {
    console.log(`"${titulo}" não está na playlist`);
    return;
  }
  playlist = playlist.filter((item) => item.titulo !== titulo);
  console.log(`Removida: ${titulo}`);
}

listar();
console.log("---");
remover("Trem Bala");
remover("Evidências");
console.log("---");
listar();
