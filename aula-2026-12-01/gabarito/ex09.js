/*
 * Gabarito — Exercício 09: Playlist (map)
 * Nível 2 — Básico
 */

const musicas = [
  { titulo: "Aquarela",          artista: "Toquinho"     },
  { titulo: "Garota de Ipanema", artista: "Tom Jobim"    },
  { titulo: "Asa Branca",        artista: "Luiz Gonzaga" },
];

const titulos = musicas.map((musica) => musica.titulo);
console.log(titulos); // [ 'Aquarela', 'Garota de Ipanema', 'Asa Branca' ]

const faixas = musicas.map((musica) => `${musica.titulo} - ${musica.artista}`);
faixas.forEach((faixa) => console.log(faixa));
// Aquarela - Toquinho
// Garota de Ipanema - Tom Jobim
// Asa Branca - Luiz Gonzaga

// O map devolve um array do MESMO tamanho: 3 músicas → 3 títulos → 3 faixas.
