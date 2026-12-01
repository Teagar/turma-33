/*
 * Gabarito — Exercício 05: Nomes Curtos
 * Nível 2 — Básico
 */

const nomes = ["Ana", "Bruno", "Carla", "Bia", "Rafael"];

// 1. Nomes com até 4 letras
const curtos = nomes.filter((nome) => nome.length <= 4);
console.log(curtos); // [ 'Ana', 'Bia' ]

// 2. Quantos são: length do array novo
console.log(`${curtos.length} nomes curtos`); // 2 nomes curtos

// 3. O primeiro nome com mais de 5 letras
const longo = nomes.find((nome) => nome.length > 5);
console.log(longo); // Rafael

// 4. Em maiúsculas: map no array que o filter criou
const curtosMaiusculos = curtos.map((nome) => nome.toUpperCase());
console.log(curtosMaiusculos); // [ 'ANA', 'BIA' ]
