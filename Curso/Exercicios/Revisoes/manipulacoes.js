const titulo = document.querySelector("h1");

titulo.textContent = "Meu gerenciador de tarefas";

const paragrafo = document.querySelectorAll(".descricao");

paragrafo.forEach((paragrafo) => {
  console.log(paragrafo.textContent);
});

const botao = document.getElementById("botao");

botao.disabled = false;

const mensagem = document.getElementById("mensagem");

mensagem.classList.remove("destaque");
