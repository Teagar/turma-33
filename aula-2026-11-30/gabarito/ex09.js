/*
 * Gabarito — Exercício 09: Construindo o filtrar na Mão
 * Nível 3 — Intermediário
 */

const idades = [12, 17, 18, 25, 15, 30];

function filtrar(lista, teste) {
  const nova = [];
  for (let i = 0; i < lista.length; i++) {
    let item = lista[i]; // dentro do for: um item novo a cada volta
    if (teste(item)) {   // o callback responde true ou false
      nova.push(item);   // guarda o ITEM, não a resposta do teste
    }
  }
  return nova;
}

console.log(filtrar(idades, (idade) => idade >= 18)); // [ 18, 25, 30 ]
console.log(filtrar(idades, (idade) => idade < 18));  // [ 12, 17, 15 ]

// Com o filter pronto: mesmo resultado do primeiro teste
console.log(idades.filter((idade) => idade >= 18));   // [ 18, 25, 30 ]
