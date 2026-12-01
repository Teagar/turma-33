/*
 * Gabarito — Exercício 08: Gastos Grandes do Mês
 * Nível 2 — Básico
 */

const gastos = [15, 120, 40, 300, 8, 75];

// 1. filter: só os gastos acima de R$ 50
const grandes = gastos.filter((gasto) => gasto > 50);
console.log(grandes); // [ 120, 300, 75 ]

// 2. forEach: soma os gastos grandes (let, porque o total vai mudar)
let total = 0;
grandes.forEach((gasto) => {
  total += gasto; // o mesmo que total = total + gasto
});

// 3. Resumo
console.log(`${grandes.length} gastos acima de R$ 50, somando R$ ${total}`); // 3 gastos, R$ 495
