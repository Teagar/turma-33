/*
 * Gabarito — Exercício 16: De Arrays Paralelos para Objetos
 * Nível 3 — Intermediário
 */

const nomes       = ["Arroz", "Leite", "Café"];
const precos      = [25, 4, 25];
const quantidades = [2, 3, 1];

// O índice ainda é usado UMA vez, aqui, para juntar os três arrays.
const compras = nomes.map((nome, indice) => {
  return { produto: nome, valor: precos[indice], quantidade: quantidades[indice] };
});

console.log(compras[1]); // { produto: 'Leite', valor: 4, quantidade: 3 }

// Daqui para baixo, só o array compras:
let total = 0;
compras.forEach((item) => {
  const subtotal = item.valor * item.quantidade;
  console.log(`${item.quantidade}x ${item.produto} = R$ ${subtotal}`);
  total += subtotal;
});
console.log(`Total: R$ ${total}`);
// 2x Arroz = R$ 50
// 3x Leite = R$ 12
// 1x Café = R$ 25
// Total: R$ 87
