// :::::::::::::::::::::
// Eventos em js
// :::::::::::::::::::::

// O addEventListener() --> Permite registrar uma função para ser executada quando determinado evento acontecer

// como nesse caso em uma evento de clique !
const botao = document.getElementById("botao");
const paragrafo = document.getElementById("mensagem");
const botao1 = document.getElementById("mostrar-mensagem");
const paragrafo1 = document.getElementById("mensagem1");
const botao2 = document.getElementById("curtir");
const paragrafo2 = document.getElementById("contador");
const incrementar1 = document.getElementById("incrementar1");
const incrementar5 = document.getElementById("incrementar5");
const zerar = document.getElementById("zerar");
const contadorCliques = document.getElementById("contador-cliques");
const apresentacao = document.getElementById("apresentacao");
const elementoNome = document.getElementById("nome");
const elementoProfissao = document.getElementById("profissao");

botao.addEventListener("click", () => {
  console.log("Você curtiu !");
  paragrafo.textContent = "Você curtiu essa publicação!";
});

botao1.addEventListener("click", mostrarMensagem);
let mostrar = false;
function mostrarMensagem() {
  mostrar = !mostrar;
  if (mostrar) {
    botao1.textContent = "Ocultar mensagem";
    paragrafo1.textContent = "Olá, desenvolvedor";
  } else {
    botao1.textContent = "Mostrar mensagem ";
    paragrafo1.textContent = "";
  }
}
let curtidas = 0;
let curtiu = false;

botao2.addEventListener("click", alternarCurtidas);

function alternarCurtidas() {
  console.log("estou alternando");
  curtiu = !curtiu;
  if (curtiu) {
    curtidas++;
    botao2.textContent = "👎🏽 Descurtir";
    botao2.classList.add("curtido");
  } else {
    curtidas--;
    botao2.textContent = "👍🏽 Curtir";
    botao2.classList.remove("curtido");
  }

  paragrafo2.textContent = `Curtidas: ${curtidas}`;
}
incrementar1.addEventListener("click", () => {
  clicou(1);
});
incrementar5.addEventListener("click", () => {
  clicou(5);
});
zerar.addEventListener("click", zerou);

let clique = 0;
function clicou(x) {
  clique += x;
  contadorCliques.textContent = `Cliques: ${clique}`;
}

function zerou() {
  clique = 0;
  contadorCliques.textContent = `Cliques: ${clique}`;
}

apresentacao.addEventListener(
  "click",
  apresentar.bind(null, "Henrique", "Desenvolvedor"),
);

let apresentou = false;
function apresentar(nome, profissao) {
  apresentou = !apresentou;
  if (apresentou) {
    apresentacao.textContent = "Ocultar apresentação";
    elementoNome.textContent = nome;
    elementoProfissao.textContent = profissao;
    console.log(`Olá, meu nome é ${nome} e eu sou ${profissao}`);
  } else {
    apresentacao.textContent = "Apresentar";
    elementoNome.textContent = "";
    elementoProfissao.textContent = "";
  }
}
