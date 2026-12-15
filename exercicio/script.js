/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 26 (08/12/2026)
   LABORATÓRIO PRÁTICO: RECURSOS MODERNOS ES6+ & ASSINCRONISMO (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: DESESTRUTURAÇÃO DE OBJETOS E ARRAYS (DESTRUCTURING)
   ========================================================================== */
const aluno = {
  nome: "Beatriz Oliveira",
  curso: "Programação para Internet",
  modulo: 2,
  ativo: true
};

const {modulo, ativo, ...dadosRestantes} = aluno;
console.log(dadosRestantes)

const podium = ["Lucas", "Fernanda", "Rafael", "Juliana"];

/*
   Atividade 1.1: Desestruturação de Objeto
   - Extraia as propriedades nome, curso e modulo do objeto aluno em uma única
     linha usando desestruturação.
   - Exiba no console: "Beatriz Oliveira cursa Programação para Internet (Módulo 2)".

   Atividade 1.2: Desestruturação de Array
   - Extraia o primeiro e o segundo colocado do array podium usando desestruturação.
   - Exiba no console o 1º e o 2º lugar.
*/

// Escreva o código do Bloco 1 abaixo:

const {nome, curso, modulo2}  = aluno;
console.log(`${nome} cursa ${curso} (Módulo ${modulo2})`);

const [primeiroLugar, segundoLugar] = podium;
console.log(`O primeiro lugar foi para ${primeiroLugar}, enqunato o segundo foi para ${segundoLugar}.`)







/* ==========================================================================
   BLOCO 2: OPERADORES SPREAD (...) E REST (...args)
   ========================================================================== */
const frontendBasico = ["HTML", "CSS"];
const frontendAvancado = ["JavaScript", "DOM"];

const configuracaoPadrao = {
  tema: "escuro",
  notificacoes: true,
  idioma: "pt-BR"
};

/*
   Atividade 2.1: Mesclagem Imutável de Arrays (Spread)
   - Crie um novo array chamado trilhaCompleta combinando frontendBasico,
     frontendAvancado e o item extra "Fetch API" usando o operador spread (...).
   - Exiba trilhaCompleta no console sem alterar os arrays originais.

   Atividade 2.2: Cópia e Atualização de Objeto (Spread)
   - Crie um novo objeto chamado configuracaoUsuario copiando configuracaoPadrao
     e sobrescrevendo apenas a propriedade tema para "claro".
   - Exiba ambos os objetos no console confirmando que o original não mudou.

   Atividade 2.3: Soma Dinâmica com Rest (...numeros)
   - Crie a função somarTodos(...numeros) que aceita qualquer quantidade de
     números e retorna a soma total utilizando reduce().
   - Teste chamando somarTodos(10, 20, 30, 40) e exiba o resultado.
*/

// Escreva o código do Bloco 2 abaixo:

const trilhaCompleta = [...frontendBasico, ...frontendAvancado, "Fetch API"];
console.log(trilhaCompleta);

const configuracaoUsuario = {...configuracaoPadrao, "tema": "claro"};
console.log(configuracaoPadrao);
console.log(configuracaoUsuario)

function somarTodos(...numeros){
  return numeros.reduce((acumulador, itemAtual) =>{
    return acumulador + itemAtual
  }, 0)
}
console.log(somarTodos(10, 20, 30, 40))




/* ==========================================================================
   BLOCO 3: OPTIONAL CHAINING (?.) E NULLISH COALESCING (??)
   ========================================================================== */
const clienteIncompleto = {
  nome: "Marcos",
  pontosFidelidade: 0,
  apelido: null
  // Nota: não possui a propriedade "endereco"
};

/*
   Atividade 3.1: Acesso Seguro Sem Quebrar o Script (?.)
   - Tente ler clienteIncompleto.endereco.cidade de forma segura utilizando
     Optional Chaining (?.) para evitar TypeError.
   - Exiba o resultado no console (esperado: undefined, sem erro!).

   Atividade 3.2: Fallback Seguro (??)
   - Crie a constante nomeExibicao usando apelido com fallback "Sem apelido" via ??.
   - Crie a constante pontos usando pontosFidelidade com fallback 100 via ??.
   - Exiba ambos no console e observe por que ?? preservou o número 0!
*/

// Escreva o código do Bloco 3 abaixo:

console.log(clienteIncompleto?.endereco?.cidade);

const nomeExibicao = clienteIncompleto.apelido ?? "sem apelido";
const pontos = clienteIncompleto.pontosFidelidade ?? 100;

console.log(nomeExibicao);
console.log(pontos);


/* ==========================================================================
   BLOCO 4: FUNDAMENTOS DO ASSINCRONISMO (EVENT LOOP & setTimeout)
   ==========================================================================
   Atividade 4.1: Simulando Uma Requisição Assíncrona
   - Exiba no console: "1. Iniciando busca no servidor..."
   - Programe um setTimeout para executar após 2000ms exibindo:
     "2. Dados recebidos do servidor com sucesso!"
   - Logo abaixo do setTimeout (fora dele), exiba:
     "3. Interface continua responsiva enquanto aguarda..."
   - Execute o script e observe a ORDEM real em que as mensagens aparecem!
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:

console.log("1. Iniciando busca no servidor...")
setTimeout(()=> {
  console.log("2. Dados recebidos do servidor com sucesso!")
},)
console.log("3. Interface continua responsiva enquanto aguarda...")


