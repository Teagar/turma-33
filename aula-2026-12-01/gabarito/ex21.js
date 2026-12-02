/*
 * Gabarito — Exercício 21: Os Cadastros do Formulário (Desafio)
 * Nível 3 — Intermediário
 */

const cadastros = [
  { nome: "Ana",   email: "ana@email.com",     idade: 20 },
  { nome: "",      email: "semnome@email.com", idade: 30 },
  { nome: "Caio",  email: "",                  idade: 16 },
  { nome: "Paula", email: "paula@email.com",   idade: 17 },
  { nome: "Bruno", email: "bruno@email.com",   idade: 25 },
];

// a) Conferir cada cadastro (só o PRIMEIRO problema de cada um)
cadastros.forEach((cadastro, indice) => {
  const numero = indice + 1;

  if (cadastro.nome === "") {
    console.log(`Cadastro ${numero}: nome vazio`);
  } else if (cadastro.email === "") {
    console.log(`Cadastro ${numero}: email vazio`);
  } else if (cadastro.idade < 18) {
    console.log(`Cadastro ${numero}: menor de idade`);
  } else {
    console.log(`Cadastro ${numero}: OK (${cadastro.nome})`);
  }
});
// Cadastro 1: OK (Ana)
// Cadastro 2: nome vazio
// Cadastro 3: email vazio
// Cadastro 4: menor de idade
// Cadastro 5: OK (Bruno)

// b) Só os nomes dos cadastros válidos (três filter encadeados e um map)
const validos = cadastros
  .filter((cadastro) => cadastro.nome !== "")
  .filter((cadastro) => cadastro.email !== "")
  .filter((cadastro) => cadastro.idade >= 18)
  .map((cadastro) => cadastro.nome);
console.log(validos); // [ 'Ana', 'Bruno' ]
