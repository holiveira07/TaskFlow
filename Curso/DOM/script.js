// :::::::::::::::::::::::::::::::::::
// 1. Seleções de Elementos
//::::::::::::::::::::::::::::::::::::

const titulo = document.querySelector("h1");
const paragrafo = document.querySelectorAll(".estudando");
const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("botao");
const botao1 = document.getElementById("salvar");
const campo = document.getElementById("nome");

//:::::::::::::::::::::::::::::::::::::
// 2. Percorrendo Elementos
//:::::::::::::::::::::::::::::::::::::

paragrafo.forEach((paragrafo) => {
  console.log(paragrafo.textContent);
});

//::::::::::::::::::::::::::::::::::::
// 3.Modificando Cooonteúdo e Propriedades
//::::::::::::::::::::::::::::::::::::

titulo.textContent = "Meu gerenciador de tarefas";
botao.disabled = false;
campo.value = "João";
botao1.title = "Salvar tarefa";

// :::::::::::::::::::::::::::::::::::
// 4. Manipulando classes CSS
//::::::::::::::::::::::::::::::::::::
botao1.classList.add("concluido");
mensagem.classList.add("descricao");
mensagem.classList.remove("destaque");
mensagem.classList.toggle("destaque");
mensagem.classList.toggle("destaque");

// :::::::::::::::::::::::::::::::::::
// 5. Inserindo conteúdo HTML
// :::::::::::::::::::::::::::::::::::
mensagem.innerHTML = "<strong>Sua primeira tarefa está pronta</strong>";
// :::::::::::::::::::::::::::::::::::
// 6. Consultando Informaçóes
// :::::::::::::::::::::::::::::::::::

console.log(titulo.textContent);
console.log(mensagem.textContent);
console.log(botao1.getAttribute("title"));
console.log(mensagem);
