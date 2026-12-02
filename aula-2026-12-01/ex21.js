/*
 * Exercício 21 — Os Cadastros do Formulário (Desafio)
 * Nível 3 — Intermediário
 *
 * Enunciado:
 * Cada objeto abaixo é o que uma pessoa preencheu num formulário de inscrição.
 * a) Com forEach, confira cada cadastro, nesta ordem, e mostre só o PRIMEIRO problema:
 *    - nome vazio ("")    → "Cadastro N: nome vazio"
 *    - email vazio ("")   → "Cadastro N: email vazio"
 *    - idade menor que 18 → "Cadastro N: menor de idade"
 *    - sem problema       → "Cadastro N: OK (Nome)"
 *    N é a posição do cadastro, começando em 1.
 * b) Encadeie filter e map para mostrar só os nomes dos cadastros válidos.
 *
 * Saída esperada:
 *   Cadastro 1: OK (Ana)
 *   Cadastro 2: nome vazio
 *   Cadastro 3: email vazio
 *   Cadastro 4: menor de idade
 *   Cadastro 5: OK (Bruno)
 *   [ 'Ana', 'Bruno' ]
 *
 * Dica: if / else if / else. É o tipo de conferência que um formulário de verdade faz.
 */

const cadastros = [
  { nome: "Ana",   email: "ana@email.com",     idade: 20 },
  { nome: "",      email: "semnome@email.com", idade: 30 },
  { nome: "Caio",  email: "",                  idade: 16 },
  { nome: "Paula", email: "paula@email.com",   idade: 17 },
  { nome: "Bruno", email: "bruno@email.com",   idade: 25 },
];

