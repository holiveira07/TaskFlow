# Diário do Curso

## Data: 14/07/2026

### Conteúdo estudado

- Conclusão do método `some()`.
- Revisão do funcionamento de callbacks.
- Revisão da diferença entre `some()`, `find()` e `filter()`.
- Exercícios práticos realizados no VS Code.

### Conceitos consolidados

- Identificar quando utilizar `some()`.
- Compreender que o callback é executado pelo método.
- Entender que o `some()` interrompe a execução ao encontrar o primeiro resultado verdadeiro.
- Transformar requisitos de negócio em expressões booleanas.

### Aplicação no TaskFlow

Foi simulada uma regra de negócio para verificar a existência de tarefas de alta prioridade, pendentes e atrasadas, utilizando o método `some()`.

### Próximo conteúdo

- Atualizar a documentação do curso.
- Iniciar o próximo método de arrays.

## Data: 20/07/2026

# Estudo de JavaScript — Método every()

## Conteúdo estudado

Foi estudado o método `every()` do JavaScript.

Objetivo:

Verificar se todos os elementos de um array atendem determinada condição.

---

## Conceito principal

O método `every()` retorna:

- `true` quando todos os elementos atendem à condição;
- `false` quando encontra pelo menos um elemento que não atende.

---

## Funcionamento

O método percorre o array executando um callback para cada elemento.

O callback retorna um valor booleano.

Exemplo:

```javascript
tarefas.every((tarefa) => tarefa.concluida);


O método interrompe a execução assim que encontra o primeiro resultado false.

Comparação com some()

Foi estudada a diferença entre:

some()

Pergunta:

"Existe algum elemento que atende à condição?"

Retorna true ao encontrar o primeiro elemento válido.

every()

Pergunta:

"Todos os elementos atendem à condição?"

Retorna false ao encontrar o primeiro elemento inválido.

Composição de métodos

Foi praticada a combinação:

filter() + every()

Exemplo aplicado ao TaskFlow:

Verificar se todas as tarefas de prioridade alta de uma equipe estão concluídas.

Raciocínio:

Filtrar as tarefas relevantes.
Verificar se todas atendem à regra.
Evolução do aprendizado

O foco deixou de ser apenas conhecer métodos isolados.

O aprendizado passou a envolver:

interpretar regras de negócio;
escolher métodos adequados;
combinar operações;
```

## 24/07/2026

## Estudo de JavaScript — Consolidação de some() e every()

Foi realizada uma revisão prática dos métodos `some()` e `every()`, com foco na interpretação e implementação de regras de negócio.

### some()

O método `some()` é utilizado para responder perguntas do tipo:

> "Existe pelo menos um elemento que atende à condição?"

O método percorre o array e retorna `true` assim que encontra o primeiro elemento que atende à condição. Caso percorra todos os elementos sem encontrar nenhum que atenda à condição, retorna `false`.

Exemplo trabalhado:

```javascript
const existeAlgumaTarefaAltaAtrasada = tarefasPrioridadeAlta.some(
  (tarefa) => tarefa.diasDeAtraso > 3,
);
```

## Revisão: Estudo de JavaScript — Método `find()`

### Objetivo da aula

Nesta etapa do curso, foi realizado um estudo aprofundado do método `find()` em JavaScript, relacionando seu funcionamento com regras de negócio do projeto TaskFlow.

O objetivo foi compreender não apenas a sintaxe do método, mas principalmente como identificar situações em que ele é adequado e diferenciá-lo de outros métodos de array já estudados.

### Método `find()`

O método `find()` é utilizado quando precisamos localizar um elemento específico dentro de um array.

Ele percorre o array e executa o callback para cada elemento.

Assim que encontra o primeiro elemento que atende à condição, interrompe a busca e retorna esse elemento.

Exemplo:

```javascript
const tarefaEncontrada = tarefas.find((tarefa) => tarefa.id === 2);
```

## Nesse caso, o método procura a primeira tarefa cujo id seja igual a 2.

O resultado retornado é o próprio objeto encontrado.

Comportamento quando o elemento não é encontrado

Quando nenhum elemento do array atende à condição do callback, o método find() retorna undefined.

Exemplo:

```javascript
const tarefaEncontrada = tarefas.find(
  (tarefa) => tarefa.id === 99,
);

Como não existe uma tarefa com id igual a 99, o resultado será:

undefined

Foi praticado o tratamento desse cenário utilizando if e else:

if (tarefaEncontrada) {
  console.log("Tarefa encontrada:", tarefaEncontrada);
} else {
  console.log("Tarefa não encontrada");
}
Comparação entre find(), filter(), some() e every()

Foi reforçada a diferença entre os métodos de array estudados:

filter()
→ seleciona todos os elementos que atendem à condição.
→ retorna um novo array.

find()
→ localiza o primeiro elemento que atende à condição.
→ retorna o elemento encontrado ou undefined.

some()
→ verifica se pelo menos um elemento atende à condição.
→ retorna true ou false.

every()
→ verifica se todos os elementos atendem à condição.
→ retorna true ou false.
```

## A escolha do método deve considerar a pergunta da regra de negócio.

Exemplos:

```javascript

"Quais tarefas são de prioridade Alta?"
→ filter()

"Qual é a tarefa de id 2?"
→ find()

"Existe alguma tarefa de prioridade Alta?"
→ some()

"Todas as tarefas estão concluídas?"
→ every()


find() utilizando diferentes propriedades

## Foi praticada a utilização do find() para localizar elementos utilizando diferentes propriedades.

Exemplo de busca por id:

const tarefaEncontrada = tarefas.find(
  (tarefa) => tarefa.id === 2,
);

Exemplo de busca por nome:

const usuarioEncontrado = usuarios.find(
  (usuario) => usuario.nome === "Maria",
);

Foi reforçado que a condição do callback pode utilizar diferentes propriedades do objeto, conforme a regra de negócio.

find() retorna apenas o primeiro resultado

Foi estudado o comportamento do find() quando existem vários elementos que atendem à mesma condição.

Exemplo:

const usuarioEncontrado = usuarios.find(
  (usuario) => usuario.nome === "Maria",
);

Se houver duas pessoas chamadas Maria, o find() retornará apenas a primeira encontrada.

Isso ocorre porque o método interrompe a execução assim que encontra o primeiro elemento válido.

Quando a regra de negócio exige todos os elementos que atendem à condição, o método adequado é filter().

const usuariosEncontrados = usuarios.filter(
  (usuario) => usuario.nome === "Maria",
);

Resultado:

[
  { id: 2, nome: "Maria" },
  { id: 4, nome: "Maria" }
]
Condições compostas com find()

Foi praticada a utilização de operadores lógicos dentro do callback.

Exemplo:

const tarefaEncontrada = tarefas.find(
  (tarefa) =>
    tarefa.prioridade === "Alta" &&
    !tarefa.concluida,
);

Nesse caso, a tarefa precisa atender simultaneamente a duas condições:

prioridade === "Alta"
E
tarefa não concluída

O find() retorna a primeira tarefa que satisfaz ambas as condições.

Foi reforçado que o find() não retorna simplesmente o primeiro elemento do array. Ele retorna o primeiro elemento que atende à condição definida no callback.

Separação entre busca e validação

Foi praticada a diferença entre utilizar o find() para localizar um elemento e utilizar uma estrutura condicional para validar uma propriedade desse elemento.

Exemplo:

const tarefaEncontrada = tarefas.find(
  (tarefa) => tarefa.id === 2,
);

if (
  tarefaEncontrada &&
  tarefaEncontrada.prioridade === "Alta"
) {
  console.log(
    "Tarefa encontrada e possui prioridade Alta",
  );
} else {
  console.log(
    "Tarefa não encontrada ou não possui prioridade Alta",
  );
}

Nesse caso:

find()
→ localiza a tarefa pelo id.

if
→ verifica se a tarefa foi encontrada.
→ verifica a prioridade da tarefa.

Essa separação ajuda a representar regras de negócio de forma mais clara.

Uso do operador && e short-circuit

Foi estudado o uso do operador lógico && para verificar a existência de um objeto antes de acessar uma de suas propriedades.

Exemplo:

if (
  tarefaEncontrada &&
  tarefaEncontrada.concluida
) {
  console.log("Tarefa concluída");
}

A primeira condição verifica se tarefaEncontrada existe.

Somente se essa condição for verdadeira será avaliada a segunda condição.

Isso evita tentar acessar uma propriedade de undefined.

Foi compreendido que:

Objeto encontrado
→ objeto é truthy.

Nenhum objeto encontrado
→ find() retorna undefined.
→ undefined é falsy.

Também foi praticado o cenário:

if (
  tarefaEncontrada &&
  !tarefaEncontrada.concluida
) {
  console.log(
    "Tarefa encontrada e não concluída",
  );
}

Nesse caso, o sistema verifica primeiro se a tarefa existe e depois verifica seu estado.

Regra de negócio e implementação

Foi reforçado um conceito importante de Engenharia de Software:

Um código pode estar sintaticamente correto e funcionar, mas ainda assim não implementar exatamente o requisito solicitado.

Foi observado que buscar uma tarefa pelo id e depois verificar sua prioridade é diferente de procurar diretamente a primeira tarefa que atende simultaneamente a critérios de prioridade e status.

Exemplo:

const tarefaEncontrada = tarefas.find(
  (tarefa) =>
    tarefa.prioridade === "Alta" &&
    !tarefa.concluida,
);

Nesse caso, o próprio critério do find() representa a regra de negócio.

Consolidação do aprendizado

O estudo do find() reforçou os seguintes conceitos:

Localização de elementos em arrays.
Retorno do primeiro elemento que atende a uma condição.
Retorno de undefined quando nenhum elemento é encontrado.
Uso de if e else para tratar resultados.
Busca utilizando diferentes propriedades.
Busca utilizando múltiplas condições.
Diferença entre primeiro resultado e todos os resultados.
Diferença entre find() e filter().
Uso de && para combinar condições.
Conceito de short-circuit.
Validação da existência de objetos antes do acesso às suas propriedades.
Relação entre métodos de array e regras de negócio.

O foco do aprendizado continua evoluindo de uma abordagem baseada apenas em conhecer métodos isolados para uma abordagem orientada à resolução de problemas e implementação de regras de negócio.

A escolha do método deve partir da pergunta que o sistema precisa responder e do tipo de resultado esperado.

Resumo:

filter()
→ vários elementos.

find()
→ primeiro elemento encontrado.

some()
→ existe pelo menos um?

every()
→ todos atendem à condição?

O método find() foi consolidado como ferramenta para localizar um elemento específico dentro de uma coleção, retornando o primeiro resultado compatível com a regra definida.
```

## Data: 10/08/2026

# Estudo de JavaScript — Método `includes()`

### Conteúdo estudado

Foi estudado o método `includes()` do JavaScript, utilizado para verificar se determinado valor existe dentro de um array.

O método retorna um valor booleano:

- `true` → quando o valor existe;
- `false` → quando o valor não existe.

Exemplo:

```javascript
const permissoesUsuario = ["visualizar", "criar", "editar"];

const usuarioTemPermissaoParaEditar = permissoesUsuario.includes("editar");

console.log(usuarioTemPermissaoParaEditar);
```

Resultado:

```text
true
```

Também foi praticado o cenário em que o valor não existe:

```javascript
const usuarioTemPermissaoParaExcluir = permissoesUsuario.includes("excluir");

console.log(usuarioTemPermissaoParaExcluir);
```

Resultado:

```text
false
```

### Aplicação em regras de negócio

O `includes()` foi relacionado ao controle de permissões e validações do TaskFlow.

Exemplo:

```javascript
const papelUsuario = ["editor", "membro"];

const usuarioEhAdministrador = "administrador";

const usuarioTemPapelDeAdministrador = papelUsuario.includes(
  usuarioEhAdministrador,
);

console.log(usuarioTemPapelDeAdministrador);
```

Nesse caso, o sistema verifica se o usuário possui determinado papel.

Também foi praticada a utilização de `toLowerCase()` antes da verificação, reforçando a importância de normalizar dados antes de realizar determinadas comparações.

### Conceito consolidado

O `includes()` deve ser utilizado quando a pergunta da regra de negócio for semelhante a:

> "Esse valor existe dentro desta coleção?"

Comparação com os métodos estudados:

```text
includes()
→ determinado valor existe?

some()
→ existe algum elemento que atende a uma condição?

every()
→ todos os elementos atendem à condição?

find()
→ qual é o primeiro elemento que atende à condição?

filter()
→ quais elementos atendem à condição?
```

---

## Data: 11/08/2026

# Estudo de JavaScript — Método `sort()`

### Conteúdo estudado

Foi iniciado o estudo do método `sort()` do JavaScript, utilizado para ordenar elementos de um array.

Foi praticada a utilização de uma função de comparação para realizar ordenações numéricas.

Exemplo:

```javascript
const numeros = [5, 2, 8, 1];

numeros.sort((a, b) => a - b);
```

Resultado:

```text
[1, 2, 5, 8]
```

### Ordenação de objetos

Foi praticada a ordenação de objetos utilizando uma propriedade numérica.

Exemplo:

```javascript
tarefas.sort((a, b) => a.prioridade - b.prioridade);
```

Nesse caso, a propriedade `prioridade` é utilizada como critério de comparação.

### Regras de negócio com `sort()`

Foi estudada uma situação mais próxima de um sistema real, na qual as prioridades são representadas por textos:

```javascript
const ordemPrioridade = {
  Alta: 1,
  Média: 2,
  Baixa: 3,
};
```

Esse objeto funciona como uma estrutura auxiliar para transformar valores textuais em valores numéricos que podem ser comparados pelo `sort()`.

A comparação:

```javascript
ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade];
```

permite ordenar as tarefas de acordo com a regra:

```text
Alta → Média → Baixa
```

Foi reforçado que `a` e `b` representam dois elementos que o algoritmo de ordenação escolhe para comparar. A função de comparação fornece ao `sort()` a regra utilizada para determinar qual elemento deve aparecer primeiro.

### Múltiplos critérios

Também foi praticada uma ordenação com mais de um critério.

Regra:

1. maior prioridade primeiro;
2. em caso de mesma prioridade, maior quantidade de dias de atraso primeiro.

Exemplo:

```javascript
tarefas.sort((a, b) => {
  if (ordemPrioridade[a.prioridade] !== ordemPrioridade[b.prioridade]) {
    return ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade];
  }

  return b.diasAtraso - a.diasAtraso;
});
```

O exercício reforçou que uma função de comparação pode representar regras de negócio compostas.

### Mutação do array original

Foi identificado um comportamento importante do `sort()`:

> O método modifica o array original.

Exemplo:

```javascript
const numeros = [5, 2, 8, 1];

const numerosOrdenados = numeros.sort((a, b) => a - b);
```

Nesse caso, tanto `numeros` quanto `numerosOrdenados` apontam para o array já ordenado.

### Ordenação sem modificar o array original

Foi praticado o uso do spread operator para criar uma cópia antes da ordenação:

```javascript
const numerosOrdenados = [...numeros].sort((a, b) => a - b);
```

Nesse caso, o array original permanece inalterado e a ordenação é aplicada à cópia.

### Conceitos consolidados

- Função de comparação do `sort()`.
- Ordenação crescente.
- Ordenação de objetos.
- Acesso a propriedades de objetos.
- Acesso dinâmico utilizando colchetes.
- Uso de objetos auxiliares para representar regras de negócio.
- Ordenação por múltiplos critérios.
- Mutabilidade do `sort()`.
- Criação de cópia com spread operator antes da ordenação.

### Aplicação no TaskFlow

O `sort()` foi relacionado à necessidade de organizar tarefas por critérios relevantes para o sistema, como:

- prioridade;
- atraso;
- futuramente, datas;
- status;
- outros critérios definidos pelas regras de negócio.

O estudo reforçou que a ordenação não deve ser tratada apenas como uma operação técnica, mas como uma implementação de uma regra definida pelo sistema.

### Próximo conteúdo

- Consolidar o método `sort()`.
- Estudar o método `reverse()`.

## Data: 26/08/2026

# Estudo de JavaScript — Método `reduce()`

### Conteúdo estudado

Foi iniciado o estudo do método `reduce()` do JavaScript, com foco na compreensão do acumulador, do elemento atual e do valor inicial.

Foi reforçado que o `reduce()` percorre os elementos do array em sequência, executando o callback uma vez para cada elemento e utilizando o resultado de uma rodada como acumulador da rodada seguinte.

### Conceito principal

O método `reduce()` permite transformar uma coleção de elementos em um único resultado acumulado.

O acumulador não precisa ser necessariamente um número. Ele pode ser:

- um número;
- um array;
- um objeto;
- outra estrutura utilizada para construir o resultado desejado.

### Acumulador e elemento atual

Foi estudada a diferença entre os parâmetros do callback:

```javascript
(acumulador, elemento)

O acumulador representa o resultado construído até aquele momento.

O segundo parâmetro representa o elemento atual do array.

Foi utilizado o exemplo de soma:

const numeros = [5, 10, 15];

const soma = numeros.reduce((acumulador, numero) => {
  return acumulador + numero;
}, 0);

Funcionamento:

0 + 5 = 5
5 + 10 = 15
15 + 15 = 30

Foi reforçado que o resultado de cada rodada passa a ser o acumulador da rodada seguinte.

Reduce com objetos

Foi praticado o acesso às propriedades do objeto atual durante a acumulação.

 Exemplo:

const tarefas = [
  { titulo: "API", horas: 3 },
  { titulo: "Login", horas: 5 },
  { titulo: "Dashboard", horas: 2 },
];

const soma = tarefas.reduce((acumulador, tarefa) => {
  return acumulador + tarefa.horas;
}, 0);

Nesse caso, o reduce() soma a propriedade horas de cada tarefa.

Combinação de métodos

Foi praticada a combinação de filter() e reduce() para implementar uma regra de negócio.

Exemplo:

Calcular o total de horas das tarefas de prioridade Alta.

Foi utilizado:

filter()
→ seleciona as tarefas relevantes.

reduce()
→ acumula as horas das tarefas selecionadas.

Também foi praticado o encadeamento dos métodos.

Reduce como contador

Foi estudado o uso de um acumulador numérico para contar ocorrências.

Exemplo:

const tarefasConcluidas = tarefas.reduce((contador, tarefa) => {
  if (tarefa.status === "concluida") {
    return contador + 1;
  }

  return contador;
}, 0);

Nesse caso, cada tarefa concluída acrescenta 1 ao contador.

Reduce construindo arrays

Foi praticado o uso de um array como acumulador.

Exemplo:

const tarefasConcluidas = tarefas.reduce((acumulador, tarefa) => {
  if (tarefa.status === "concluida") {
    acumulador.push(tarefa.titulo);
  }

  return acumulador;
}, []);


Foi reforçado que o acumulador pode ser uma estrutura diferente de um número.

Reduce construindo objetos

Foi estudada a utilização de um objeto vazio como acumulador para agrupar dados por uma propriedade.

Exemplo:

const agruparTarefasPrioridade = tarefas.reduce((acumulador, tarefa) => {
  if (!acumulador[tarefa.prioridade]) {
    acumulador[tarefa.prioridade] = [];
  }

  acumulador[tarefa.prioridade].push(tarefa.titulo);

  return acumulador;
}, {});

Resultado:

{
  Alta: ["API", "Login", "Testes"],
  Média: ["Dashboard"],
  Baixa: ["Documentação"]
}

Foi explicado que:

acumulador[tarefa.prioridade]

acessa dinamicamente a propriedade correspondente à prioridade da tarefa atual.

Assim, valores como "Alta", "Média" e "Baixa" determinam dinamicamente em qual grupo a informação será armazenada.

Funcionamento por rodadas

Foi consolidado que o reduce() não permanece processando um único objeto várias vezes.

Ele percorre o array em sequência:

elemento 1
↓
callback
↓
acumulador atualizado
↓
elemento 2
↓
callback
↓
acumulador atualizado
↓
próximo elemento

O acumulador é carregado de uma rodada para a seguinte até chegar ao resultado final.

Consolidação

O estudo ampliou a compreensão dos métodos de array e reforçou a escolha de métodos de acordo com a pergunta da regra de negócio.

Resumo:

filter()
→ selecionar elementos.

map()
→ transformar elementos.

find()
→ localizar o primeiro elemento.

some()
→ verificar se existe algum.

every()
→ verificar se todos atendem à condição.

reduce()
→ acumular, contar, agrupar ou construir um resultado.
Próximo conteúdo
Continuar a prática integrada dos métodos de arrays.
Consolidar reduce() em situações diferentes.
Prosseguir com o fluxo da Fase 1.
```

## Data: 03/09/2026

# Estudo de JavaScript — Funções e reutilização de métodos

### Conteúdo estudado

Foi iniciada a etapa de estudo de funções em JavaScript, com foco em parâmetros, argumentos, `return` e criação de funções reutilizáveis.

Foi reforçada a diferença entre:

- parâmetro → variável definida na declaração da função;
- argumento → valor fornecido na chamada da função;
- `return` → resultado devolvido pela função.

### Funções com métodos de array

Foi praticada a utilização de métodos de array dentro de funções, transformando operações que antes eram executadas diretamente em funções reutilizáveis.

Exemplo:

```javascript
function obterTarefasPendentes(tarefas) {
  return tarefas.filter((tarefa) => tarefa.status === "pendente");
}
```

Nesse caso, a função recebe um array por meio do parâmetro `tarefas` e retorna somente as tarefas pendentes.

### Combinação de `filter()` e `map()`

Foi praticada a combinação de métodos para selecionar e transformar dados.

Exemplo:

```javascript
function obterTitulosTarefasPendentes(tarefas) {
  return tarefas
    .filter((tarefa) => tarefa.status === "pendente")
    .map((tarefa) => tarefa.titulo);
}
```

O `filter()` seleciona os objetos relevantes e o `map()` transforma os objetos selecionados em seus respectivos títulos.

### Condições compostas

Foi praticada a utilização do operador `&&` dentro do `filter()` para representar regras que exigem mais de uma condição.

Exemplo:

```javascript
function obterTitulosPorStatusEPrioridade(tarefas, status, prioridade) {
  return tarefas
    .filter(
      (tarefa) => tarefa.status === status && tarefa.prioridade === prioridade,
    )
    .map((tarefa) => tarefa.titulo);
}
```

A função passou a receber `status` e `prioridade` como parâmetros, tornando a regra reutilizável para diferentes combinações.

### Funções com `reduce()`

Foi praticada a utilização do `reduce()` dentro de funções reutilizáveis.

Exemplo:

```javascript
function obterTotalHorasPorPrioridade(tarefas, prioridade) {
  return tarefas.reduce((totalHoras, tarefa) => {
    if (tarefa.prioridade === prioridade) {
      return totalHoras + tarefa.horas;
    }

    return totalHoras;
  }, 0);
}
```

Nesse caso:

- `totalHoras` representa o total acumulado;
- `tarefa` representa o elemento atual;
- `tarefa.horas` representa o valor acrescentado ao acumulador;
- `0` é o valor inicial do acumulador.

### Consolidação

Foi reforçado que uma função pode encapsular uma regra de negócio e receber os valores que determinam seu comportamento por meio de parâmetros.

O estudo avançou de operações isoladas com métodos de array para funções reutilizáveis que combinam:

```text
função
↓
parâmetros
↓
regra de negócio
↓
método de array
↓
resultado
```

### Aplicação no TaskFlow

Os exercícios foram relacionados ao contexto de tarefas, utilizando regras como:

- obter tarefas por status;
- obter títulos de tarefas;
- filtrar por status e prioridade;
- calcular horas por prioridade.

### Próximo conteúdo

- Continuar a prática de funções reutilizáveis.
- Integrar funções com `filter()`, `map()`, `reduce()` e outros métodos já estudados.
- Começar a analisar o problema e escolher a operação adequada antes de implementar a função.

## Data: 16/09/2026

# Estudo de JavaScript — Consolidação de filter(), map() e reduce()

### Conteúdo estudado

Foi realizada uma revisão prática dos métodos `filter()`, `map()` e `reduce()`, com foco não apenas na sintaxe, mas também na escolha do método de acordo com a regra de negócio.

Foi reforçado que:

- `filter()` seleciona elementos com base em uma condição e retorna um novo array;
- `map()` transforma os elementos e também retorna um novo array;
- `reduce()` percorre o array acumulando valores até produzir um único resultado.

### `reduce()` e valor inicial

Foi revisado o papel do valor inicial do acumulador.

Exemplo:

```javascript
const numeros = [2, 4, 6];

const total = numeros.reduce((acumulador, numero) => {
  return acumulador + numero;
}, 10);

Nesse caso, o acumulador começa em 10.
A execução ocorre assim:
10 + 2 = 12
12 + 4 = 16
16 + 6 = 22
Também foi reforçado que, quando um valor inicial é informado, um array vazio não causa erro.
Exemplo:
[].reduce((acumulador, numero) => {
  return acumulador + numero;
}, 0);
Resultado:
0
Combinação de filter() e reduce()
Foi criada uma função para calcular o total de horas das tarefas de alta prioridade.
function obterTotalDeHorasPorTarefasDeAltaPrioridade(tarefas) {
  return tarefas
    .filter((tarefa) => tarefa.prioridade === "Alta")
    .reduce((acumulador, tarefa) => {
      return acumulador + tarefa.horas;
    }, 0);
}
Nesse fluxo:
filter()
↓
seleciona as tarefas de prioridade alta
↓
reduce()
↓
soma as horas das tarefas selecionadas
Regra de negócio
Foi discutida a diferença entre:
tarefa.prioridade === "Alta"
e:
tarefa.prioridade !== "Baixa"
Apesar de, em determinados dados, os resultados poderem ser iguais, as regras de negócio são diferentes.
A segunda regra é mais abrangente, pois também permite valores futuros como:
Urgente
Média
Crítica
Combinação de filter() e map()
Foi criada uma função para obter somente os títulos das tarefas de prioridade alta.
function obterTitulosDeTarefasPrioridadeAlta(tarefas) {
  return tarefas
    .filter((tarefa) => tarefa.prioridade === "Alta")
    .map((tarefa) => tarefa.titulo);
}
O resultado produzido pelo filter() mantém os objetos completos.
Exemplo:
[
  { titulo: "API", prioridade: "Alta", horas: 5 },
  { titulo: "Testes", prioridade: "Alta", horas: 2 }
]
Após o map():
["API", "Testes"]
Foi consolidada a diferença:
filter()
→ seleciona

map()
→ transforma
Formatação para exibição
Foi utilizado o método join() para transformar o array de títulos em uma string adequada para exibição.
Exemplo:
const mensagem = titulosPrioridadeAlta.join(", ");
Também foi feita uma renderização simples no HTML utilizando:
document.getElementById("mensagem").textContent =
  `Títulos de tarefas com prioridade alta: ${mensagem}`;
Foi reforçado que textContent é adequado quando o objetivo é inserir somente texto, sem necessidade de interpretar HTML.
Separação de responsabilidades
Foi discutida a importância de manter diferentes etapas com responsabilidades claras.
Exemplo:
filter()
→ seleção

map()
→ transformação

join()
→ formatação para apresentação

textContent
→ exibição na interface
Essa separação facilita a leitura, a manutenção e a explicação do código.
Explicação técnica
Além da implementação, foi iniciada uma nova prática: explicar o código como em uma entrevista técnica.
Foram treinadas perguntas como:
- por que utilizar filter() antes de map()?
- por que utilizar filter() junto com reduce()?
- qual a diferença entre filter() e map()?
- qual o papel do valor inicial do reduce()?
- por que duas regras diferentes podem gerar o mesmo resultado?
Aplicação no TaskFlow
Os exercícios continuaram utilizando o domínio do TaskFlow, trabalhando com:
- prioridade;
- horas;
- títulos;
- seleção de tarefas;
- transformação de dados;
- acumulação;
- exibição de resultados no HTML.
Próximo conteúdo
- Continuar a prática de map().
- Criar novos objetos a partir de objetos existentes.
- Combinar título e horas em novos arrays.
- Continuar o treino de explicação técnica das soluções.
```

## Data: 26–27/10/2026

## Revisão prática dos métodos de array

### `map()` — transformação de objetos

Foi retomada a transformação de arrays de objetos com `map()`.

Práticas realizadas:

- percorrer objetos individualmente;
- calcular uma propriedade booleana a partir de cada objeto;
- criar novos objetos com propriedades selecionadas;
- retornar um array de objetos transformados;
- utilizar funções declaradas e arrow functions.

Foi verificado que o resultado do `map()` depende do valor retornado pelo callback. A transformação de cada usuário produziu sua própria propriedade `ehMaiorDeIdade`, incluindo `true` para adultos e `false` para uma pessoa de 17 anos.

### `filter()` — seleção de tarefas

Foi realizado um exercício para selecionar tarefas com status `"Pendente"`, preservando os objetos completos.

A solução utilizou `filter()` com uma condição de igualdade estrita.

### `find()` — localização do primeiro elemento

Foi realizado um exercício para localizar a primeira tarefa pendente. A solução utilizou `find()` e retornou o primeiro objeto correspondente, em vez de um array de resultados.

### `some()` — verificação de existência

Foi praticada a verificação da existência de pelo menos uma tarefa concluída. O resultado esperado e obtido foi `true`.

### `every()` — verificação de todos os elementos

Foi iniciado um exercício para verificar se todas as tarefas estavam pendentes.

Pontos de atenção identificados:

- passar o array `tarefas` como argumento ao chamar a função;
- respeitar a diferença entre letras maiúsculas e minúsculas em comparações de strings;
- utilizar `"Pendente"` exatamente como aparece nos dados.

A última versão apresentada ainda utilizava `"pendente"` na comparação. É necessário confirmar a correção antes de considerar esse exercício concluído.

### Organização das revisões

Foi definida uma estratégia para evitar revisões repetitivas e permitir o avanço do curso:

- fazer um exercício curto por método;
- se a solução estiver correta, seguir para o próximo método;
- corrigir somente a dificuldade identificada quando houver erro;
- concluir a rodada de revisões dos principais métodos;
- avançar para novos conteúdos, mantendo revisões integradas em momentos apropriados.

### Próximo passo

1. Concluir a validação de `every()`.
2. Revisar `includes()` com um exercício curto.
3. Prosseguir pelos métodos ainda pendentes na rodada de revisão.
4. Avançar para conteúdos novos depois de concluir essa etapa.

## Data: 27/10/2026

## Revisão de métodos JavaScript e estruturas de controle

### `sort()` — ordenação de tarefas

Foi implementada a ordenação crescente das tarefas pela propriedade `horas`, utilizando `sort()` e o comparador `a.horas - b.horas`.

Foi utilizada a sintaxe `[...tarefas]` para criar uma cópia do array antes da ordenação, preservando o array original.

### Verificação individual da carga horária

Foi criada uma verificação fora da função de ordenação para identificar individualmente as tarefas que excedem o limite de horas recomendado.

Conceitos praticados:

- `for...of` para percorrer um array;
- `const` para declarar a variável que representa o elemento atual;
- `if` para verificar a condição `tarefa.horas > 3`;
- template literals para exibir o título da tarefa na mensagem.

Foi esclarecida a diferença entre percorrer um array de objetos e somar os valores de todos os objetos.

### `reduce()` — acumulação de valores

Foi realizado um exercício para somar as horas de todas as tarefas.

A solução utilizou `reduce()`, um acumulador inicializado com `0` e o retorno `contador + tarefa.horas`.

O resultado obtido foi `10` horas.

### Conclusão da rodada de revisão

Foram revisados os métodos `map()`, `filter()`, `find()`, `some()`, `every()`, `includes()`, `sort()` e `reduce()`.

A prática também reforçou `for...of`, `if`, acesso às propriedades de objetos, comparação numérica e organização das responsabilidades do código.

### Próxima etapa

Avançar para conteúdo novo conforme a sequência do curso, mantendo revisões pontuais e atualizando os diários a cada etapa relevante.

### JavaScript — Transformação de objetos com map()

- Pratiquei o uso de `map()` para transformar objetos de um array de usuários.
- Aprendi a calcular propriedades individualmente dentro do callback do `map()`.
- Utilizei o operador `&&` para combinar condições de acesso.
- Aprendi a utilizar `...usuario` para preservar as propriedades originais ao retornar um novo objeto.
- Diferenciei o estado da conta (`ativo`) da permissão de acesso (`podeAcessarOSistema`).
- Entendi que o objeto retornado pelo `map()` contém as propriedades explicitamente retornadas ou copiadas, e não recebe automaticamente todas as propriedades do objeto original.

### JavaScript — Encadeamento de filter() e map()

- Aprendi a encadear `filter()` e `map()` em uma única operação.
- Utilizei `filter()` para selecionar tarefas com status "Pendente".
- Utilizei `map()` para transformar as tarefas selecionadas.
- Calculei minutos a partir das horas de cada tarefa.
- Utilizei o spread (`...tarefa`) para preservar as propriedades originais.
- Desenvolvi o exercício de forma independente, sem consultar uma solução pronta.

# Atualização do planejamento do curso — Novembro de 2026

## Nova direção do curso

O planejamento do curso foi reorganizado para direcionar os estudos à preparação profissional para uma vaga de Desenvolvedor Front-End Júnior até 30/06/2027.

O projeto TaskFlow continuará sendo nosso projeto principal, mas sua construção profissional será realizada no momento adequado, após a consolidação dos fundamentos necessários.

### Tecnologias e conteúdos previstos

1. JavaScript moderno e aprofundamento da linguagem.
2. DOM, eventos e APIs do navegador.
3. Programação assíncrona, Fetch API e consumo de APIs REST.
4. TypeScript.
5. Vite, NPM e ferramentas de desenvolvimento.
6. React.
7. React Router e gerenciamento de estado e dados.
8. Testes com Vitest, React Testing Library e Playwright.
9. Acessibilidade, performance e segurança.
10. Git, GitHub, integração contínua e deploy.

### Metodologia

- Estudo sequencial, sem antecipar etapas.
- Exercícios práticos antes da implementação de funcionalidades maiores.
- Escrita manual do código pelo estudante.
- Análise de erros e depuração.
- Aplicação gradual dos conhecimentos no TaskFlow.
- Revisão e documentação dos aprendizados.

O React será o principal framework de desenvolvimento estudado. O objetivo não é aprender várias ferramentas superficialmente, mas desenvolver domínio prático de uma stack profissional.

### JavaScript — Reduce com acumulador objeto

- Utilizei `reduce()` para construir um objeto de resumo a partir de um array de tarefas.
- Inicializei o acumulador com múltiplas propriedades.
- Implementei contadores para tarefas totais, pendentes e concluídas.
- Utilizei `++` para incrementar a quantidade de tarefas.
- Utilize `+=` para acumular as horas das tarefas pendentes.
- Apliquei condicionais para atualizar propriedades específicas do acumulador.
- Reforcei a importância de retornar o acumulador em cada iteração.
- Identifiquei e corrigi um erro causado pela ausência de `return`.

Exercício prático: construção de um resumo do TaskFlow com total de tarefas, pendentes, concluídas e horas pendentes.

Resultado validado com Node.js:
{ total: 5, pendentes: 3, concluídas: 2, horasPendentes: 9 }

### JavaScript — Destructuring, rest e spread

- Pratiquei destructuring para extrair propriedades de objetos e objetos aninhados.
- Utilizei renomeação de propriedades e valores padrão.
- Pratiquei rest em arrays, parâmetros de funções e objetos.
- Utilizei spread para copiar e combinar objetos e arrays.
- Revisei a diferença entre cópia rasa e cópia de objetos aninhados.

### JavaScript — Integração de filter() e map()

- Selecionei tarefas com `filter()` usando condições de status.
- Transformei os resultados com `map()` em novos objetos.
- Preservei propriedades com o spread (`...tarefa`).
- Calculei novas informações, como minutos a partir das horas.

## Data: 17/11/2026

# JavaScript — Spread, map() e atualização imutável de objetos

### Conteúdo estudado

Foi realizada uma prática de consolidação envolvendo `map()`, spread operator e atualização imutável de objetos dentro de arrays.

### Conceitos praticados

- Utilização de `map()` para percorrer arrays e produzir um novo array.
- Utilização de `if` para identificar um objeto específico pelo seu `id`.
- Utilização de `...tarefa` para preservar as propriedades existentes ao criar um novo objeto.
- Atualização de propriedades após a cópia, compreendendo a importância da ordem do spread.
- Utilização de spread aninhado para criar uma nova cópia de objetos internos.
- Importância de retornar um resultado em todos os caminhos do callback do `map()`.

### Exercício prático

Foi implementada a atualização de uma tarefa específica, alterando seu status para `"Concluída"` e seu responsável para `"Henrique"`.

```javascript
const tarefas1Atualizadas = tarefas1.map((tarefa) => {
  if (tarefa.id === 2) {
    return {
      ...tarefa,
      status: "Concluída",
      responsavel: {
        ...tarefa.responsavel,
        nome: "Henrique",
      },
    };
  }

  return tarefa;
});
```

## Data: 25/11/2026

## Aula — Revisão de Closures, Referências e Cópia de Objetos

### Conteúdos estudados

- Revisão de escopo e comportamento de variáveis.
- Closures e preservação do ambiente léxico.
- Compartilhamento e independência de estados entre closures.
- Encapsulamento de variáveis utilizando closures.
- Diferença entre variável privada e propriedade pública de um objeto.
- Diferença entre `let` e `const` na reatribuição de variáveis.
- Referências compartilhadas entre objetos.
- Cópia de objetos utilizando spread operator (`...`).
- Shallow Copy (cópia superficial).
- Cópia de objetos aninhados utilizando spread.

### Conceitos praticados

- Cada chamada de uma função que cria uma closure pode manter seu próprio estado independente.
- Duas variáveis podem apontar para o mesmo objeto.
- Atribuir um objeto a outra variável não cria uma cópia.
- `const` impede a reatribuição da variável, mas permite modificar propriedades do objeto.
- O spread cria um novo objeto, mas sua cópia é superficial.
- Objetos internos podem continuar compartilhando referências após uma cópia superficial.
- A cópia de objetos aninhados com spread permite criar cópias independentes dos níveis explicitamente copiados.

### Exercícios práticos

Foram realizados exercícios envolvendo contas bancárias com closures, referências compartilhadas, atribuição de objetos, spread e cópia de objetos aninhados.

### Resultado da aula

Houve avanço na compreensão de closures, encapsulamento, referências e cópias de objetos, com atenção especial à diferença entre compartilhar uma referência e criar um novo objeto.

## Data: 30/11/2026

### Aula — Referências, Cópia Superficial e Cópia Profunda em JavaScript

**Conteúdos estudados:**

- Atribuição de objetos por referência.
- Diferença entre compartilhar uma referência e criar um novo objeto.
- Cópia superficial (_Shallow Copy_) utilizando o operador spread (`...`).
- Comportamento de objetos aninhados durante uma cópia superficial.
- Cópia profunda (_Deep Copy_) utilizando `structuredClone()`.
- Cópia profunda manual utilizando spread aninhado.
- Limitações do `structuredClone()`, especialmente com funções.
- Diferenças entre propriedades primitivas e propriedades que armazenam referências a objetos.

**Práticas realizadas:**

1. Criação de objetos e cópias utilizando atribuição direta.
2. Identificação de alterações compartilhadas entre objetos.
3. Criação de cópias superficiais com spread.
4. Criação de cópias profundas com spread aninhado.
5. Utilização de `structuredClone()` em objetos com propriedades aninhadas.
6. Comparação dos valores do objeto original e de suas cópias.
7. Identificação do comportamento de funções durante a clonagem.

**Aprendizado principal:**

A atribuição direta de um objeto compartilha a mesma referência. O spread cria uma cópia superficial, mantendo referências compartilhadas nos objetos aninhados. Já `structuredClone()` permite criar uma cópia profunda de estruturas de dados compatíveis, mantendo o objeto original independente das alterações realizadas na cópia.

**Observação:**

Funções não são compatíveis com o algoritmo de clonagem estruturada e podem provocar `DataCloneError`.

### 03/12/2026

### DOM — Document Object Model

DOM significa Document Object Model (Modelo de Objetos do Documento).

É uma representação estruturada do documento HTML, organizada
como uma árvore de objetos.

O JavaScript utiliza o DOM para acessar, consultar e modificar
os elementos da página.

Uma analogia para compreender:

- HTML: estrutura da página.
- CSS: aparência visual.
- JavaScript: cérebro responsável pelo comportamento e pela interação.
- DOM: representação da página que permite ao JavaScript
  interagir com seus elementos.

  ## Manipulação do DOM — Seleção e alteração de elementos

### C — Conceito

O DOM (Document Object Model) representa o documento HTML como uma estrutura de objetos que permite ao JavaScript acessar e manipular os elementos da página.

### A — Aplicação

Utilizamos o DOM para selecionar elementos, alterar textos, modificar propriedades, percorrer coleções e manipular classes CSS.

### D — Demonstração

- `document.querySelector()` — seleciona o primeiro elemento correspondente.
- `document.querySelectorAll()` — seleciona todos os elementos correspondentes e retorna uma NodeList.
- `document.getElementById()` — seleciona um elemento pelo ID.
- `textContent` — lê ou altera o conteúdo textual.
- `forEach()` — percorre uma coleção de elementos.
- `classList.remove()` — remove uma classe CSS.
- `disabled` — permite consultar ou alterar o estado de um botão.

### E — Evidência

Foi desenvolvido um exercício prático que:

1. Alterou o título da página.
2. Percorreu parágrafos e exibiu seus textos no console.
3. Habilitou um botão.
4. Removeu uma classe CSS de uma mensagem.

### R — Revisão

Consolidada a diferença entre `querySelector()` e `querySelectorAll()`, além da seleção por ID, manipulação de conteúdo, propriedades e classes.

# Módulo 10 — Manipulação do DOM

## Aula 4 — Eventos, callbacks e controle de estado

**Data:** 09/12/2026

### C — Conceito

Eventos são ocorrências detectadas pelo navegador que permitem ao JavaScript reagir às ações do usuário.

O método `addEventListener()` registra um ouvinte para determinado evento, permitindo executar uma função quando ele acontecer.

Uma função callback é uma função passada como argumento para outra função, para ser executada posteriormente ou em um momento específico.

### A — Aplicação

Os eventos permitem criar interatividade nas aplicações, como:

- Responder a cliques em botões.
- Mostrar e ocultar mensagens.
- Curtir e descurtir publicações.
- Atualizar informações na interface.
- Executar funcionalidades em resposta às ações do usuário.

### D — Demonstração

#### 1. Utilizando addEventListener()

```javascript
botao.addEventListener("click", () => {
  console.log("Botão clicado!");
});
```

# Módulo 10 — Manipulação do DOM

## Aula 4 — Parâmetros, argumentos, bind() e callbacks

**Data:** 10/12/2026

### C — Conceito

**Parâmetros e argumentos**

- Parâmetros são identificadores declarados na definição de uma função.
- Argumentos são os valores enviados durante a chamada da função.
- Os parâmetros recebem os argumentos correspondentes.

**Método bind()**

O método `bind()` cria uma nova função com valores previamente associados aos seus parâmetros.

Quando utilizado em um `addEventListener()`, permite preparar os argumentos sem executar a função imediatamente.

**Controle de estado**

Variáveis booleanas podem controlar a alternância entre dois estados, utilizando o operador `!`.

### A — Aplicação

Os conceitos foram aplicados em:

- Contador com incremento de 1 ou 5.
- Botão para zerar o contador.
- Apresentação e ocultação de dados de um perfil.
- Reutilização de funções com diferentes argumentos.
- Atualização de elementos HTML utilizando `textContent`.

### D — Demonstração

#### 1. Função com parâmetro

```javascript
let clique = 0;

function clicou(quantidade) {
  clique += quantidade;
  contadorCliques.textContent = `Cliques: ${clique}`;
}
```

#### 2. Callbacks com argumentos

```javascript
incrementar1.addEventListener("click", () => {
  clicou(1);
});

incrementar5.addEventListener("click", () => {
  clicou(5);
});
```

#### 3. Utilizando bind()

```javascript
apresentacao.addEventListener(
  "click",
  apresentar.bind(null, "Henrique", "Desenvolvedor"),
);
```

#### 4. Alternância de apresentação

```javascript
let apresentou = false;

function apresentar(nome, profissao) {
  apresentou = !apresentou;

  if (apresentou) {
    apresentacao.textContent = "Ocultar apresentação";
    elementoNome.textContent = nome;
    elementoProfissao.textContent = profissao;
  } else {
    apresentacao.textContent = "Apresentar";
    elementoNome.textContent = "";
    elementoProfissao.textContent = "";
  }
}
```

### E — Evidência

Foram implementadas e testadas funcionalidades de contador e apresentação de perfil, utilizando parâmetros, argumentos, callbacks, `bind()`, variáveis booleanas e manipulação do DOM.

### R — Revisão

Consolidada a diferença entre parâmetros e argumentos, a utilização de `bind()` para preparar funções com argumentos e a aplicação de callbacks em eventos do DOM.

### 17/12/2026

## Módulo 4 — Manipulação do DOM

### Aula: Eventos, Callbacks, Propagação e Delegação de Eventos

# 1. Eventos no JavaScript

Eventos são acontecimentos detectados pelo navegador que permitem que o JavaScript execute determinadas ações.

Exemplos:

- Clique em um botão (`click`).
- Digitação em um campo (`input`).
- Envio de um formulário (`submit`).
- Movimento do mouse (`mousemove`).

Para reagir a um evento, utilizamos o método `addEventListener()`.

```javascript
botao.addEventListener("click", () => {
  console.log("Você clicou no botão!");
});
```

O método recebe dois argumentos principais:

1. O tipo de evento que será observado.
2. A função que será executada quando o evento acontecer.

# 2. Callbacks

Callback é uma função passada como argumento para outra função, para ser executada posteriormente ou em determinado momento.

Exemplo:

```javascript
function mostrarMensagem() {
  console.log("Olá, desenvolvedor!");
}

botao.addEventListener("click", mostrarMensagem);
```

É importante compreender a diferença:

- `mostrarMensagem`: passa a referência da função.
- `mostrarMensagem()`: executa a função imediatamente.

Não devemos executar a função diretamente quando queremos que o `addEventListener()` aguarde o evento para chamá-la.

Exemplo incorreto:

```javascript
botao.addEventListener("click", console.log("Olá!"));
```

Nesse caso, `console.log()` é executado imediatamente, e seu retorno é passado ao `addEventListener()`.

# 3. Parâmetros e argumentos em callbacks

Parâmetro é a variável declarada na definição da função.

Argumento é o valor fornecido quando a função é chamada.

Exemplo:

```javascript
function clicou(valor) {
  console.log(valor);
}

clicou(5);
```

Nesse exemplo:

- `valor` é o parâmetro.
- `5` é o argumento.

Quando uma função recebe um parâmetro e não recebe um argumento correspondente, o valor será `undefined`, caso não exista um valor padrão.

# 4. Passando argumentos para callbacks

Uma função registrada diretamente no `addEventListener()` não recebe automaticamente os argumentos personalizados que desejamos passar.

Podemos resolver isso utilizando uma arrow function:

```javascript
botao.addEventListener("click", () => {
  clicou(5);
});
```

Também estudamos o método `bind()`.

O `bind()` cria uma nova função com argumentos previamente definidos.

```javascript
function somar(a, b) {
  console.log(a + b);
}

botao.addEventListener("click", somar.bind(null, 10, 20));
```

Nesse exemplo:

- `bind()` prepara a função.
- `null` indica que não precisamos definir um contexto específico para `this`.
- `10` e `20` são os argumentos previamente definidos.
- A função será executada quando o evento acontecer.

Comparamos duas formas:

```javascript
() => clicou(5);
```

```javascript
clicou.bind(null, 5);
```

Ambas permitem preparar argumentos para uma função que será executada posteriormente.

# 5. Construção de funcionalidades com eventos

Desenvolvemos exercícios práticos para compreender como eventos, funções, variáveis e manipulação do DOM trabalham juntos.

## 5.1. Alternância de curtida

Construímos uma funcionalidade de curtir e descurtir utilizando:

- Variável de estado booleana.
- Condicional `if/else`.
- Atualização de contador.
- `classList`.
- `textContent`.

O exercício demonstrou como uma variável pode controlar o comportamento de uma interface.

## 5.2. Exibir e ocultar conteúdo

Desenvolvemos uma funcionalidade para exibir e ocultar informações por meio de um botão.

Utilizamos:

- Eventos de clique.
- Variáveis booleanas.
- Condicionais.
- `textContent`.

Também observamos que uma string vazia (`""`) é suficiente para limpar o conteúdo textual de um elemento.

## 5.3. Contador de cliques

Criamos um contador com três ações:

- Incrementar de 1 em 1.
- Incrementar de 5 em 5.
- Zerar o contador.

Implementação estudada:

```javascript
let clique = 0;

function clicou(x) {
  clique += x;
  contadorCliques.textContent = `Cliques: ${clique}`;
}

function zerou() {
  clique = 0;
  contadorCliques.textContent = `Cliques: ${clique}`;
}

incrementar1.addEventListener("click", () => clicou(1));
incrementar5.addEventListener("click", () => clicou(5));
zerar.addEventListener("click", zerou);
```

O exercício reforçou a utilização de parâmetros e argumentos em funções chamadas por eventos.

# 6. Organização e separação de responsabilidades

Desenvolvemos uma funcionalidade de apresentação de perfil, exibindo nome e profissão ao clicar em um botão.

Durante o exercício, trabalhamos com:

- Separação entre elementos do DOM e variáveis de dados.
- Funções responsáveis por apresentar informações.
- Funções responsáveis por ocultar informações.
- Variável booleana para controlar o estado da interface.
- Alternância entre apresentar e ocultar.

Exemplo da estrutura desenvolvida:

```javascript
function apresentarDados(nome, profissao) {
  apresentacao.textContent = "Ocultar Apresentação";
  elementoNome.textContent = nome;
  elementoProfissao.textContent = profissao;
}

function ocultarDados() {
  apresentacao.textContent = "Apresentar";
  elementoNome.textContent = "";
  elementoProfissao.textContent = "";
}

let perfilVisivel = false;

function alternarApresentacao(nome, profissao) {
  perfilVisivel = !perfilVisivel;

  if (perfilVisivel) {
    apresentarDados(nome, profissao);
  } else {
    ocultarDados();
  }
}

apresentacao.addEventListener(
  "click",
  alternarApresentacao.bind(null, "Henrique", "Desenvolvedor"),
);
```

Também analisamos o que acontece quando uma função é chamada diretamente, sem passar pelo evento.

Identificamos que chamar uma função diretamente pode alterar a interface sem atualizar a variável que controla o estado.

Isso pode provocar uma inconsistência entre o estado lógico e o que está sendo exibido na tela.

Esse conceito será importante futuramente no estudo de gerenciamento de estado com React.

# 7. Refatoração e separação de responsabilidades

Estudamos a diferença entre refatoração e otimização.

**Refatoração:**
Consiste em reorganizar o código internamente sem alterar seu comportamento observável.

Objetivos:

- Melhorar a legibilidade.
- Facilitar a manutenção.
- Reduzir duplicações.
- Organizar responsabilidades.

**Otimização:**
Busca melhorar aspectos como desempenho, consumo de memória e utilização de recursos.

Também trabalhamos a ideia de que uma função deve possuir uma responsabilidade bem definida sempre que isso contribuir para a organização do código.

# 8. Objeto Event

O objeto `event` é fornecido automaticamente pelo navegador quando um evento acontece.

Ele contém informações sobre o evento ocorrido e os elementos envolvidos.

Exemplo:

```javascript
function identificarEvento(event) {
  console.log(event);
}

botao.addEventListener("click", identificarEvento);
```

Propriedades estudadas:

- `event.type`: informa o tipo de evento.
- `event.target`: identifica o elemento onde o evento foi iniciado.
- `event.currentTarget`: identifica o elemento ao qual o listener está associado.

# 9. Diferença entre target e currentTarget

O `target` identifica o elemento que iniciou o evento.

O `currentTarget` identifica o elemento no qual o listener está sendo executado.

Exemplo:

```html
<button id="botao">
  <span>Clique aqui</span>
</button>
```

Se o listener estiver registrado no botão e o clique acontecer no `span`:

- `event.target`: será o `span`.
- `event.currentTarget`: será o `button`.

Se o clique acontecer diretamente no botão:

- `event.target`: será o `button`.
- `event.currentTarget`: será o `button`.

# 10. Propagação de eventos — Event Bubbling

Event Bubbling é o mecanismo pelo qual um evento iniciado em um elemento se propaga em direção aos seus elementos ancestrais.

Exemplo:

```html
<div id="pai">
  <div id="filho">
    <button id="botao">Clique aqui</button>
  </div>
</div>
```

Ao clicar no botão, considerando listeners registrados nos três elementos, a propagação acontece nesta ordem:

1. Botão.
2. Filho.
3. Pai.

## 10.1. stopPropagation()

O método `event.stopPropagation()` interrompe a propagação do evento para os elementos ancestrais.

## 10.2. preventDefault()

O método `event.preventDefault()` impede o comportamento padrão do navegador.

Exemplos:

- Impedir o envio padrão de um formulário.
- Impedir a navegação padrão de um link.

**Diferença fundamental:**

- `stopPropagation()`: interrompe a propagação do evento.
- `preventDefault()`: impede o comportamento padrão do navegador.

Os dois métodos possuem finalidades diferentes.

# 11. Delegação de Eventos — Event Delegation

A Delegação de Eventos consiste em registrar um único listener em um elemento ancestral para tratar eventos originados em seus elementos descendentes.

Em vez de adicionar um listener individual em cada elemento, utilizamos o mecanismo de propagação dos eventos.

Exemplo:

```html
<ul id="lista-tarefa">
  <li>Estudar JavaScript</li>
  <li>Praticar DOM</li>
  <li>Estudar React</li>
  <li>Revisar CSS</li>
</ul>
```

Registrando um único listener no elemento pai:

```javascript
const listaTarefa = document.getElementById("lista-tarefa");

listaTarefa.addEventListener("click", (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

Ao clicar em uma `<li>`, o evento propaga-se até o `<ul>`, permitindo que o listener identifique o elemento que iniciou o evento.

# 12. Identificando o elemento clicado

Utilizando `event.target.textContent`, conseguimos recuperar o conteúdo textual do elemento que recebeu o clique.

```javascript
listaTarefa.addEventListener("click", (event) => {
  console.log(event.target.textContent);
});
```

Entretanto, quando existem elementos diferentes dentro da lista, o resultado depende do elemento efetivamente clicado.

Por exemplo, se uma tarefa contém um botão:

```html
<ul id="lista-tarefa">
  <li>
    Estudar JavaScript
    <button>Excluir</button>
  </li>
  <li>
    Praticar DOM
    <button>Excluir</button>
  </li>
</ul>
```

Ao clicar no botão, `event.target` identifica o botão, e não a `<li>`.

Por isso, precisamos localizar o elemento da tarefa relacionado ao clique.

# 13. Método closest()

O método `closest()` procura o elemento mais próximo que corresponde a um seletor CSS.

A busca começa no próprio elemento e segue em direção aos seus ancestrais.

Exemplo:

```javascript
const tarefa = event.target.closest("li");
```

Se o clique acontecer em um botão dentro de uma `<li>`, o método encontrará a `<li>` correspondente.

O método retorna:

- Um elemento DOM, quando encontra correspondência.
- `null`, quando não encontra nenhum elemento correspondente.

# 14. Tratamento de null

Durante o exercício, encontramos o erro:

```text
Uncaught TypeError: Cannot read properties of null (reading 'textContent')
```

O problema ocorreu porque tentamos acessar `textContent` de um resultado `null`.

Exemplo:

```javascript
const tarefa = event.target.closest("li");

console.log(tarefa.textContent);
```

Se `closest("li")` não encontrar uma `<li>`, a variável `tarefa` receberá `null`.

Não podemos acessar propriedades de um elemento inexistente.

Para resolver, utilizamos uma condição:

```javascript
const tarefa = event.target.closest("li");

if (tarefa) {
  console.log(tarefa.textContent);
} else {
  console.log("Nenhuma tarefa encontrada");
}
```

# 15. Exercício prático em andamento

Estamos desenvolvendo uma lista de tarefas utilizando Delegação de Eventos.

Código atual trabalhado:

```javascript
const listaTarefa = document.getElementById("lista-tarefa");

listaTarefa.addEventListener("click", (event) => {
  const limiteDoClique = event.target.closest("li");

  if (limiteDoClique) {
    console.log(limiteDoClique.textContent);
  } else {
    console.log("clique no botão EXCLUIR");
  }
});
```

Durante a análise, identificamos uma questão importante:

O `else` não garante que o clique aconteceu no botão excluir. Ele será executado sempre que o clique não encontrar uma `<li>` correspondente.

Portanto, precisamos aprender a identificar especificamente o botão clicado, utilizando `closest("button")`.

### Próxima etapa

Continuar o exercício de Delegação de Eventos:

1. Identificar a tarefa correspondente ao clique.
2. Identificar especificamente o botão de exclusão.
3. Diferenciar o clique na tarefa do clique no botão.
4. Implementar a exclusão da tarefa utilizando `remove()`.
5. Testar a funcionalidade e tratar situações inesperadas.

**Status da aula:** em andamento.
