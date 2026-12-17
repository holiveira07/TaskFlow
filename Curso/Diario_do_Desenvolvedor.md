# Diário do Desenvolvedor

## Data: 14/07/2026

### Evolução técnica

Nesta etapa do curso, consolidei o entendimento do método `some()` e sua aplicação em cenários semelhantes aos encontrados em sistemas reais.

Também deixei de focar apenas na sintaxe e passei a interpretar primeiro os requisitos para, em seguida, escolher a melhor solução.

### Melhorias na metodologia

- O VS Code passou a ser o ambiente principal para desenvolvimento e prática.
- O chat será utilizado para explicações, revisões de código e discussões técnicas.
- Os exercícios foram reorganizados para manter uma estrutura mais organizada.

### Boas práticas adotadas

- Utilização de nomes de variáveis mais descritivos.
- Organização dos exercícios por assunto.
- Versionamento das alterações utilizando commits padronizados.
- Execução dos exercícios diretamente no terminal do VS Code.

### Reflexão

Percebo uma evolução na forma de resolver problemas. Antes eu pensava principalmente na sintaxe; agora procuro entender o problema, definir as regras de negócio e só então implementar a solução.

---

## `Diario_do_Desenvolvedor.md`

Adicionar uma reflexão:

```markdown
# Evolução como Desenvolvedor

## Raciocínio sobre regras de negócio

Durante os exercícios com arrays em JavaScript foi praticada a transformação de requisitos em lógica de programação.

Exemplo:

Regra:

"Todas as tarefas de prioridade Alta da equipe Backend estão concluídas?"

Processo:

1. Identificar quais dados participam da regra.
2. Selecionar esses dados com `filter()`.
3. Validar a condição usando `every()`.

---

## Aprendizado importante

Foi reforçado que a escolha de um método deve partir da pergunta que o sistema precisa responder.

Exemplos:

- Existe algum? → `some()`
- Todos atendem? → `every()`
- Quais atendem? → `filter()`
- Encontrar um elemento → `find()`

---

## Mentalidade desenvolvida

O objetivo não é apenas escrever código que funciona.

O objetivo é criar soluções:

- claras;
- legíveis;
- fáceis de manter;
- alinhadas às regras do sistema.
```

## 24/07/2026

## Evolução do raciocínio de desenvolvimento

Nesta etapa, continuei praticando JavaScript utilizando métodos de arrays em situações inspiradas em regras de negócio do TaskFlow.

O estudo reforçou a diferença entre `some()` e `every()` e mostrou como utilizar um array previamente filtrado para realizar diferentes análises sobre o mesmo conjunto de dados.

Também pratiquei condições compostas com operadores lógicos e desenvolvi maior atenção ao comportamento dos métodos durante a execução, especialmente ao fato de que `some()` e `every()` podem interromper a iteração assim que o resultado já pode ser determinado.

Um ponto importante aprendido foi analisar o estado dos dados após cada operação. Depois que um array é filtrado, o resultado pode ser armazenado em uma variável e reutilizado em outras operações, evitando repetir uma filtragem que já foi realizada.

A prática também reforçou uma habilidade importante para o desenvolvimento de software: traduzir perguntas de negócio em operações lógicas.

Exemplos:

- "Existe alguma tarefa que atende à condição?" → `some()`
- "Todas as tarefas atendem à condição?" → `every()`
- "Quais tarefas atendem à condição?" → `filter()`

O aprendizado continua avançando da compreensão isolada da sintaxe para a construção de soluções baseadas em regras de negócio.

### 27/07/2026 `Diario_do_Desenvolvedor.md`

```markdown
## Registro de Evolução — JavaScript

### Estudo realizado

Continuidade dos estudos de JavaScript com foco em métodos de arrays e aplicação prática em regras de negócio relacionadas ao projeto TaskFlow.

Nesta etapa, foi aprofundado o método `find()`.

### Principais aprendizados

Foi consolidado o entendimento de que o `find()` deve ser utilizado quando a aplicação precisa localizar um elemento específico.

O método retorna o primeiro elemento que atende à condição definida no callback e interrompe a busca após encontrar esse elemento.

Também foi compreendido que, quando nenhum elemento atende à condição, o retorno é `undefined`.

Durante os exercícios, foram praticadas buscas utilizando:

- `id`;
- nome;
- prioridade;
- status de conclusão;
- múltiplas condições combinadas com `&&`.

### Aplicação prática

Os exercícios foram relacionados ao contexto do TaskFlow, simulando situações como:

- localizar uma tarefa pelo `id`;
- verificar se uma tarefa foi encontrada;
- verificar se uma tarefa está concluída;
- localizar a primeira tarefa de alta prioridade ainda não concluída;
- localizar usuários por nome;
- tratar situações em que o elemento procurado não existe.

### Evolução do raciocínio

O estudo reforçou que a escolha de um método de array deve partir da regra de negócio e do resultado esperado.
```

## Foi consolidada a diferença entre:

```text
filter()
→ retorna vários elementos.

find()
→ retorna o primeiro elemento encontrado.

some()
→ retorna true ou false para verificar se existe algum elemento.

every()
→ retorna true ou false para verificar se todos atendem à condição.

Também foi reforçada a importância de diferenciar:

localizar um objeto;
verificar se o objeto existe;
analisar as propriedades do objeto encontrado.
Conceitos de JavaScript reforçados
Callback.
Retorno de métodos de array.
find().
undefined.
Valores truthy e falsy.
Operador lógico &&.
Short-circuit.
Condições compostas.
Estruturas condicionais com if e else.

```

## Reflexão profissional

O estudo mostrou que escrever código funcional não é suficiente. É necessário compreender o requisito e garantir que a implementação corresponda exatamente à regra de negócio.

A prática com find() ajudou a desenvolver a capacidade de transformar uma necessidade do sistema em uma condição de busca precisa.

O aprendizado continua seguindo a abordagem de compreender o problema, interpretar a regra de negócio, escolher a ferramenta adequada e então implementar a solução.

## Registro de Evolução — JavaScript

### Estudo de `includes()`

Foi estudado o método `includes()` e sua aplicação em verificações simples de existência de valores dentro de arrays.

Os exercícios foram relacionados a situações de regras de negócio, especialmente permissões e papéis de usuários.

A prática reforçou uma habilidade importante: identificar o tipo de pergunta que o sistema precisa responder antes de escolher o método.

Exemplo:

```text
"Esse usuário possui a permissão editar?"
→ includes()
```

Isso complementa o raciocínio desenvolvido nos estudos anteriores:

```text
Existe algum elemento que atende?
→ some()

Todos atendem?
→ every()

Qual é o primeiro elemento?
→ find()

Quais elementos atendem?
→ filter()

Esse valor existe na coleção?
→ includes()
```

### Evolução no estudo de `sort()`

O estudo do `sort()` representou uma evolução na complexidade das regras implementadas.

Inicialmente, a ordenação foi praticada com números. Depois, os exercícios passaram para objetos e, posteriormente, para regras de negócio mais próximas de um sistema real.

Um ponto importante foi compreender que o computador não possui conhecimento sobre o significado de valores como:

```text
Alta
Média
Baixa
```

Foi necessário transformar essa regra em uma representação que pudesse ser processada pelo algoritmo:

```javascript
const ordemPrioridade = {
  Alta: 1,
  Média: 2,
  Baixa: 3,
};
```

Isso ajudou a reforçar um conceito importante de desenvolvimento:

> Regras do mundo real precisam ser traduzidas para estruturas e operações que o computador consiga processar.

### Raciocínio sobre o funcionamento do `sort()`

Inicialmente houve dificuldade para compreender a comparação entre `a` e `b`.

Foi esclarecido que `a` e `b` não representam elementos específicos escolhidos pelo programador. São os dois elementos que o algoritmo de ordenação está comparando naquele momento.

A função de comparação funciona como uma regra geral que pode ser aplicada a diferentes pares de elementos.

Esse entendimento foi importante para deixar de interpretar a função como uma comparação fixa entre valores específicos.

### Múltiplos critérios

Também foi praticada uma regra de negócio com dois critérios:

1. ordenar pela prioridade;
2. em caso de empate, ordenar pela quantidade de dias de atraso.

Esse exercício exigiu a utilização de estruturas condicionais dentro da função de comparação.

O aprendizado mostrou que métodos de array podem representar regras de negócio progressivamente mais complexas e que a lógica deve ser construída de acordo com o requisito.

### Mutabilidade e imutabilidade

Outro aprendizado importante foi perceber que `sort()` modifica o array original.

Foi então praticada a utilização do spread operator:

```javascript
[...array].sort(...)
```

para criar uma cópia antes da ordenação.

Essa diferença foi registrada como um conceito importante para etapas futuras do curso, especialmente quando forem estudados frameworks e gerenciamento de estado.

### Reflexão profissional

Os exercícios de `includes()` e `sort()` reforçaram que aprender programação não significa apenas memorizar métodos.

O objetivo é compreender:

```text
Problema
↓
Regra de negócio
↓
Estrutura dos dados
↓
Operação necessária
↓
Implementação
↓
Validação do resultado
```

O estudo também mostrou que uma solução pode exigir estruturas auxiliares para representar regras que existem no domínio do sistema.

Essa forma de raciocínio será importante quando o curso avançar para backend, banco de dados, APIs e arquitetura do TaskFlow.

A evolução continua sendo direcionada para a capacidade de construir sistemas reais, e não apenas para a resolução isolada de exercícios de JavaScript.

## Data: 26/08/2026

## Registro de Evolução — JavaScript

### Estudo de `reduce()`

Nesta etapa, avancei no estudo de JavaScript com foco no método `reduce()` e na construção de resultados a partir de coleções de dados.

A principal dificuldade inicial foi compreender a relação entre o acumulador e o elemento atual. A prática mostrou que o acumulador recebe o resultado de cada rodada e esse resultado é utilizado na rodada seguinte.

### Evolução do raciocínio

O estudo não ficou limitado à soma de números.

Foram praticadas diferentes formas de utilização do `reduce()`:

- acumular valores numéricos;
- contar ocorrências;
- construir arrays;
- construir objetos;
- agrupar informações;
- combinar `filter()` e `reduce()`.

Isso ajudou a desenvolver uma visão mais ampla sobre o papel dos métodos de array.

### Aplicação ao TaskFlow

Os exercícios foram relacionados a situações que poderiam existir dentro do TaskFlow, como:

- calcular horas de trabalho;
- contar tarefas concluídas;
- somar horas de tarefas de determinada prioridade;
- agrupar tarefas por prioridade.

### Aprendizado importante

Foi reforçado que o acumulador não possui um tipo fixo.

Dependendo do problema, ele pode começar como:

```text
0
[]
{}
```

## Data: 03/09/2026

## Registro de Evolução — JavaScript

### Funções como unidades reutilizáveis

Nesta etapa, comecei a trabalhar com funções de forma mais estruturada, deixando de utilizá-las apenas como blocos isolados e passando a utilizá-las para encapsular regras de negócio.

Foi consolidada a diferença entre parâmetros e argumentos:

```text
parâmetro
→ variável definida pela função.

argumento
→ valor enviado na chamada da função.
```

Também foi reforçado o papel do `return` como mecanismo para devolver o resultado produzido pela função.

### Reutilização

Um dos principais aprendizados foi perceber que parâmetros tornam uma função flexível.

Em vez de criar uma função específica para contar apenas tarefas pendentes, foi criada uma função capaz de receber o status desejado:

```javascript
function contarTarefasPorStatus(tarefas, status) {
  return tarefas.reduce((contador, tarefa) => {
    if (tarefa.status === status) {
      return contador + 1;
    }

    return contador;
  }, 0);
}
```

A mesma função pode ser utilizada para diferentes valores:

```javascript
contarTarefasPorStatus(tarefas, "pendente");
contarTarefasPorStatus(tarefas, "concluida");
```

Isso reforçou a importância de evitar regras desnecessariamente fixas quando o comportamento pode ser parametrizado.

### Combinação de métodos

Foi praticada a utilização de funções que combinam métodos de array.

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

O raciocínio utilizado foi:

```text
dados
↓
filter()
↓
seleção dos objetos relevantes
↓
map()
↓
transformação para o formato necessário
```

Esse exercício reforçou que a escolha dos métodos deve partir do resultado que a função precisa produzir.

### `reduce()` dentro de funções

Também foi praticado o uso do `reduce()` para criar funções que acumulam valores.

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

Durante essa prática, houve uma dificuldade inicial para interpretar:

```javascript
return totalHoras + tarefa.horas;
```

A execução foi analisada rodada por rodada.

Foi consolidado que:

```text
totalHoras
→ resultado acumulado até aquele momento.

tarefa.horas
→ valor da tarefa atual que será acrescentado.
```

Exemplo:

```text
0 + 3 = 3
3 + 2 = 5
```

O resultado de uma rodada passa a ser o acumulador da rodada seguinte.

### Evolução do raciocínio

O estudo continua avançando da memorização de métodos para a construção de soluções reutilizáveis.

A sequência de raciocínio praticada foi:

```text
Problema
↓
Regra de negócio
↓
Dados necessários
↓
Parâmetros
↓
Método adequado
↓
Implementação
↓
Validação do resultado
```

Esse processo aproxima os exercícios da forma como funções de um sistema real são projetadas.

### Aplicação no TaskFlow

As funções foram construídas utilizando o domínio de tarefas do TaskFlow, trabalhando com:

- status;
- prioridade;
- títulos;
- horas;
- filtros;
- transformações;
- contagem;
- acumulação.

A prática reforçou que funções podem servir como uma camada de organização entre os dados do sistema e as regras que precisam ser executadas sobre esses dados.

### Reflexão profissional

A principal evolução desta etapa foi perceber que escrever uma função não significa apenas colocar código dentro de `function`.

É necessário definir:

- qual problema a função resolve;
- quais dados ela precisa receber;
- quais parâmetros representam esses dados;
- qual resultado deve retornar;
- como tornar seu comportamento reutilizável.

O próximo passo será aumentar gradualmente a complexidade dessas funções, mantendo os métodos de array já estudados em prática constante.

## Data: 16/09/2026

## Registro de Evolução — JavaScript

### Consolidação de `filter()`, `map()` e `reduce()`

Nesta etapa, o foco foi consolidar melhor o papel de cada método de array e, principalmente, aprender a explicar o motivo de cada escolha.

Foi reforçado que:

```text
filter()
→ seleciona elementos com base em uma condição.

map()
→ transforma os elementos e cria um novo array.

reduce()
→ acumula valores até produzir um único resultado.
```

## Data: 26–27/10/2026

## Registro de Evolução — Revisão de métodos JavaScript

### Retomada prática de `map()`, `filter()`, `find()`, `some()` e `every()`

Nesta etapa, foram realizados exercícios práticos de revisão utilizando tarefas do TaskFlow e objetos de usuários.

O objetivo foi recuperar os conhecimentos já estudados, identificar dificuldades pontuais e preparar a continuidade do curso sem prolongar revisões desnecessárias.

### Conhecimentos demonstrados

- Utilização de `map()` para transformar objetos e produzir um novo array.
- Criação de propriedades booleanas a partir de condições avaliadas individualmente para cada objeto.
- Utilização de `filter()` para selecionar tarefas que atendem a uma condição.
- Utilização de `find()` para retornar o primeiro objeto correspondente.
- Utilização de `some()` para verificar se pelo menos um elemento atende a uma condição.
- Utilização de `every()` para verificar se todos os elementos atendem a uma condição.
- Criação de funções reutilizáveis para receber arrays como parâmetros.
- Utilização de funções tradicionais e arrow functions.

### Pontos de atenção

Durante o exercício com `every()`, foram identificadas duas dificuldades pontuais:

- esquecer de passar o array como argumento na chamada da função;
- comparar strings com diferenças entre letras maiúsculas e minúsculas.

Esses pontos devem ser reforçados durante a prática, sem necessidade de repetir integralmente os conteúdos já estudados.

### Evolução da estratégia de aprendizagem

Foi estabelecido que as revisões dos principais métodos de JavaScript devem ser objetivas e ter um limite claro.

A estratégia acordada é:

- realizar um exercício curto por método;
- avançar quando a solução estiver correta;
- corrigir especificamente o ponto que apresentar dificuldade;
- concluir a rodada de revisões;
- priorizar o avanço para conteúdos novos;
- utilizar revisões integradas posteriormente para consolidar o conhecimento.

O objetivo de longo prazo permanece o domínio progressivo de JavaScript para desenvolvimento Front-end e Back-end, incluindo aplicações CRUD e sistemas mais avançados.

### Próxima etapa

Concluir a validação de `every()`, revisar `includes()` com um exercício curto e continuar a rodada de revisão dos métodos principais.

Após essa etapa, avançar para conteúdos novos conforme a sequência registrada no Diário do Curso.

## Data: 27/10/2026

## Evolução prática — ordenação, verificação e acumulação

Nesta etapa, foram integrados métodos de array e estruturas de controle em exercícios com tarefas do TaskFlow.

### Competências praticadas

- Ordenar tarefas por quantidade de horas com `sort()`.
- Preservar o array original utilizando a sintaxe spread.
- Percorrer objetos com `for...of`.
- Utilizar `const` como variável de iteração.
- Aplicar `if` para verificar individualmente a carga horária de cada tarefa.
- Utilizar template literals para gerar mensagens dinâmicas.
- Somar horas de tarefas com `reduce()`, retornando corretamente o acumulador.

### Aprendizado importante

Foi esclarecido que a verificação individual de cada tarefa é diferente da soma de todas as horas. Para identificar qual tarefa ultrapassa o limite, é necessário acessar `tarefa.horas` durante a iteração.

Também foi estudado como o `for...of` inicializa a variável de iteração para cada elemento, sem exigir a reatribuição manual de uma constante.

### Resultado

A ordenação e a identificação individual de tarefas acima de três horas funcionaram corretamente. O exercício de `reduce()` retornou o total de dez horas.

### Próxima etapa

Concluir o registro desta revisão e avançar para o próximo conteúdo do curso, evitando repetições desnecessárias.

### Competência desenvolvida — Transformação de objetos e regras de acesso

Pratiquei a transformação de objetos com `map()`, criando propriedades calculadas com base nos dados de cada usuário.

Consolidei os seguintes conceitos:

- Callback executado individualmente para cada elemento.
- Operador lógico `&&` para combinar condições.
- Operador spread (`...`) para copiar propriedades de objetos.
- Diferença entre uma conta ativa e a autorização para acessar um sistema.
- Importância de utilizar nomes de propriedades que representem claramente cada informação.

Exercício aplicado: determinar se usuários podem acessar um sistema considerando maioridade e estado ativo da conta.

### Competência desenvolvida — Encadeamento de métodos de array

Consegui implementar de forma independente uma função que combina `filter()` e `map()`.

Demonstrei compreensão de:

- Seleção de elementos com `filter()`.
- Transformação de elementos com `map()`.
- Encadeamento de métodos.
- Retorno de novos objetos.
- Preservação de propriedades com spread.
- Cálculos derivados dos dados de cada objeto.

Evolução: passei a combinar métodos de array para resolver um problema prático sem depender de uma solução pronta.

# Redirecionamento profissional — Novembro de 2026

## Objetivo

Preparar-me para competir por uma vaga de Desenvolvedor Front-End Júnior até 30 de junho de 2027, antes da conclusão da graduação em Engenharia de Software, prevista para o final de 2027.

## Estratégia

O plano de desenvolvimento foi reorganizado para priorizar as competências exigidas no desenvolvimento Front-End moderno.

A estratégia consiste em consolidar os fundamentos de JavaScript, avançar para TypeScript e React e, posteriormente, desenvolver aplicações com integração de APIs, testes automatizados, acessibilidade e boas práticas de engenharia de software.

## Projeto principal

O TaskFlow continuará sendo o projeto central de aplicação dos conhecimentos.

A implementação de sua versão profissional acontecerá progressivamente, respeitando a sequência de aprendizagem e evitando antecipar tecnologias ainda não estudadas.

## Disponibilidade de estudo

Dedicação prevista: entre 1 hora e 1 hora e 30 minutos por dia.

## Compromisso

Priorizar consistência, prática, compreensão dos fundamentos e construção de portfólio.

O objetivo não é apenas concluir um curso, mas desenvolver competências demonstráveis em projetos e estar preparado para processos seletivos de Desenvolvedor Front-End Júnior.

### Competência desenvolvida — Acumulação de dados com reduce()

Implementei uma solução utilizando `reduce()` para gerar um resumo de tarefas.

Demonstrei capacidade de:

- Construir objetos a partir de arrays.
- Trabalhar com acumuladores contendo múltiplas propriedades.
- Contabilizar elementos de acordo com condições.
- Somar valores específicos dos objetos.
- Identificar erros de execução e corrigir a ausência de retorno do acumulador.
- Validar o comportamento do código utilizando Node.js.

Evolução: compreendi a diferença entre incrementar um contador (`++`) e acumular valores variáveis (`+=`).

## Competência desenvolvida — Destructuring, rest, spread, filter e map

Pratiquei recursos modernos do JavaScript para extrair, copiar e transformar dados.

- Utilizei destructuring para extrair propriedades de objetos e objetos aninhados.
- Apliquei renomeação de propriedades e valores padrão durante a desestruturação.
- Utilizei rest em arrays, parâmetros de funções e objetos para reunir os valores restantes.
- Utilizei spread para criar cópias e novos objetos e arrays a partir de dados existentes.
- Diferenciei cópia rasa de uma cópia que também recria objetos aninhados.
- Combinei `filter()` e `map()` para selecionar tarefas e transformá-las em novos objetos.
- Preservei propriedades existentes com `...tarefa` ao adicionar informações calculadas.

Evolução: passei a escolher entre destructuring, rest, spread, `filter()` e `map()` conforme a transformação necessária nos dados.

## Data: 17/11/2026

## Evolução prática — Atualização imutável de objetos

Nesta etapa, avancei na aplicação de JavaScript moderno utilizando `map()` e spread operator para atualizar objetos dentro de arrays.

### Competências praticadas

- Identificação de elementos por meio de uma propriedade `id`.
- Criação de novos arrays utilizando `map()`.
- Atualização de propriedades sem modificar os objetos originais.
- Cópia de objetos com spread operator.
- Cópia de objetos aninhados utilizando spread dentro de spread.
- Utilização de retornos condicionais dentro do callback do `map()`.

### Dificuldades e evolução

Durante o exercício, inicialmente houve dificuldade em organizar os retornos e estruturar corretamente o novo objeto.

Foi identificado que a ausência de `return` para os elementos que não atendiam à condição fazia com que o resultado apresentasse valores `undefined`.

Após a correção, consegui construir a solução com orientação, preservando as propriedades originais e atualizando somente a tarefa desejada.

### Validação do resultado

Comparei o objeto original com o atualizado e confirmei que o responsável original permaneceu como `"Carlos"`, enquanto a nova versão passou a apresentar `"Henrique"`.

### Reflexão profissional

O exercício reforçou que criar um novo array não significa necessariamente criar cópias independentes de todos os objetos.

Também compreendi melhor a importância de identificar referências compartilhadas, especialmente quando trabalhamos com objetos aninhados.

Essa compreensão será importante na próxima etapa do curso, principalmente no gerenciamento de estado com React.

### Próximo passo

Continuar a consolidação de JavaScript moderno e avançar para os próximos conteúdos da sequência do curso, aplicando os conceitos no TaskFlow.

## Data: 25/11/2026

## Registro de evolução — Closures e referências em JavaScript

### Conhecimentos praticados

- Criação de closures para preservar estados internos.
- Compartilhamento de estado entre referências ao mesmo objeto.
- Encapsulamento de variáveis por meio de funções.
- Diferença entre reatribuição de variáveis `let` e `const`.
- Manipulação de objetos e propriedades.
- Cópia superficial utilizando spread operator.
- Identificação de referências compartilhadas em objetos aninhados.
- Criação de cópias independentes de objetos internos utilizando spread.

### Dificuldades e evolução

Durante os exercícios, foi necessário reforçar a diferença entre uma variável privada mantida por uma closure e uma propriedade criada diretamente em um objeto.

Também foram trabalhadas situações em que duas variáveis apontam para o mesmo objeto e situações em que um novo objeto é criado por meio do spread operator.

Houve um equívoco inicial na identificação dos efeitos de uma cópia superficial, que foi corrigido durante a resolução dos exercícios.

### Reflexão profissional

Compreender referências, closures e cópias de objetos é importante para desenvolver aplicações JavaScript previsíveis.

Esses conhecimentos serão especialmente úteis no trabalho com gerenciamento de estado e imutabilidade no React.

### Próximo passo

Continuar os exercícios de cópia superficial e aprofundar o conceito de cópia profunda (Deep Copy), antes de avançar para os próximos conteúdos do curso.

## Data: 30/11/2026

### Registro de evolução — Referências e Cópias de Objetos

**Conhecimentos praticados:**

- Compreensão de referências em objetos JavaScript.
- Diferença entre atribuição direta e cópia de objetos.
- Utilização do operador spread para cópias superficiais.
- Criação de cópias independentes de objetos aninhados.
- Utilização de `structuredClone()` para cópias profundas.
- Identificação de limitações da clonagem estruturada.

**Dificuldades encontradas:**

Durante os exercícios, houve algumas confusões ao identificar qual variável estava sendo consultada e qual objeto havia recebido determinada alteração.

Também foi necessário reforçar a diferença entre uma cópia superficial e uma cópia profunda, principalmente no tratamento de objetos aninhados.

**Evolução percebida:**

Consegui construir sozinho uma cópia profunda utilizando spread aninhado e também utilizar `structuredClone()` em um objeto com endereço e contato.

Os exercícios ajudaram a compreender que objetos diferentes podem compartilhar referências internas ou possuir estruturas completamente independentes.

**Reflexão profissional:**

O conhecimento sobre referências e cópias de objetos é importante para evitar alterações indesejadas em estruturas de dados. Esse entendimento será especialmente relevante nos próximos estudos de JavaScript e, futuramente, no desenvolvimento com React, principalmente no gerenciamento de estado e na imutabilidade.

## 03/12/2026

## Registro de evolução — Manipulação do DOM

**Data:** 03/12/2026  
**Assunto:** Consolidação dos fundamentos de Manipulação do DOM

### O que aprendi

- Compreendi o DOM como a representação do documento HTML que permite ao JavaScript acessar e manipular os elementos da página.
- Aprendi a diferença entre `querySelector()` e `querySelectorAll()`.
- Pratiquei a seleção de elementos por tag, classe e ID.
- Consolidei o uso de `textContent` para alterar textos.
- Pratiquei o `forEach()` para percorrer coleções de elementos.
- Aprendi a modificar propriedades como `disabled`.
- Pratiquei a manipulação de classes CSS com `classList.remove()`.

### Prática realizada

Desenvolvi um exercício utilizando JavaScript para:

1. Alterar o título da página.
2. Percorrer parágrafos e exibir seus conteúdos no console.
3. Habilitar um botão.
4. Remover uma classe CSS de um elemento.

### Minha evolução

Consegui reunir diferentes conceitos de Manipulação do DOM em um único exercício, escrevendo o código e compreendendo a função de cada instrução.

### Ponto de atenção

Continuar praticando para ganhar velocidade e autonomia na manipulação de elementos HTML.

### Próxima etapa

Estudar e praticar eventos com `addEventListener()`, consolidando a interação entre JavaScript e elementos da página.

## Registro de evolução — Eventos e interatividade no DOM

**Data:** 09/12/2026

### Conteúdo estudado

Avancei nos estudos de Manipulação do DOM, aprofundando o funcionamento dos eventos, funções callback e organização do código JavaScript.

### Práticas desenvolvidas

**1. Botão de curtir e descurtir**

Desenvolvi uma funcionalidade de curtidas utilizando um único botão.

Durante a implementação, pratiquei:

- Controle de estado com variáveis booleanas.
- Alternância de valores com o operador `!`.
- Estruturas condicionais `if/else`.
- Incremento e decremento de valores.
- Atualização de elementos com `textContent`.
- Manipulação de classes CSS.

Também melhorei a apresentação visual do botão utilizando CSS, transições e efeitos de interação.

**2. Organização da funcionalidade**

Inicialmente, toda a lógica estava concentrada dentro do `addEventListener()`.

Depois, consegui separar a lógica em uma função nomeada chamada `alternarCurtidas()`.

Essa mudança me ajudou a compreender melhor a separação de responsabilidades.

**3. Botão de mostrar e ocultar mensagem**

Desenvolvi outra funcionalidade utilizando:

- Uma variável booleana.
- Alternância de estado com `!`.
- Estrutura `if/else`.
- Função nomeada.
- Evento `click`.
- Atualização do conteúdo do parágrafo e do texto do botão.

### Dificuldades e descobertas

Durante os exercícios, tive dificuldade inicial para lembrar como controlar o incremento e decremento de uma variável.

Também precisei compreender melhor a diferença entre passar uma referência de função e executar uma função imediatamente.

Consegui identificar sozinho um erro na lógica do botão de curtidas, causado pela utilização incorreta da condição `if` após a alternância do estado.

Essa experiência ajudou a desenvolver meu raciocínio de depuração (debugging).

### Minha evolução

Consegui construir duas funcionalidades interativas utilizando os conceitos estudados, adaptando uma lógica já conhecida para resolver um problema diferente.

Também comecei a compreender melhor a importância de organizar o código em funções com responsabilidades específicas.

Percebi que não basta fazer o código funcionar: é importante entender o fluxo de execução e saber explicar o motivo de cada instrução.

### Próximos passos

- Continuar praticando eventos `click`.
- Consolidar funções callback.
- Praticar funções nomeadas e separação de responsabilidades.
- Avançar gradualmente para outros eventos do DOM.

## Registro de evolução — Parâmetros, bind() e interatividade no DOM

**Data:** 10/12/2026

### Conteúdo estudado

Continuei os estudos sobre eventos e callbacks no JavaScript, aprofundando parâmetros, argumentos e o método `bind()`.

### Práticas desenvolvidas

**1. Contador com incremento variável**

Implementei um contador com dois botões:

- Um adiciona 1.
- Outro adiciona 5.
- Um terceiro botão zera o contador.

Utilizei uma única função para realizar os incrementos, recebendo valores diferentes por parâmetros.

**2. Apresentação de perfil**

Desenvolvi uma funcionalidade para apresentar e ocultar informações utilizando:

- `addEventListener()`;
- `bind()`;
- Parâmetros e argumentos;
- Variável booleana;
- Operador `!`;
- Estrutura `if/else`;
- `textContent`.

**3. Depuração e nomenclatura**

Identifiquei um problema causado pela utilização dos mesmos nomes para parâmetros e elementos do DOM.

Aprendi a utilizar nomes mais descritivos para diferenciar elementos HTML de valores recebidos pelas funções.

### Dificuldades e descobertas

Compreendi que `bind()` prepara uma nova função com argumentos definidos, mas não executa a função imediatamente.

Também consolidei a diferença entre passar uma referência de função e executar uma função diretamente.

### Inteligência artificial aplicada

Iniciei o estudo de desenvolvimento assistido por IA, comparando minha implementação com uma alternativa gerada pela ferramenta.

Observei como a separação de responsabilidades pode melhorar a organização e a manutenção do código.

### Minha evolução

Consegui reutilizar funções em diferentes situações, trabalhar com argumentos distintos e implementar funcionalidades interativas sem duplicar a lógica principal.

Também pratiquei a análise crítica de código apresentado por IA.

### Próximos passos

- Consolidar eventos e callbacks.
- Continuar praticando funções com parâmetros.
- Aprender a avaliar e testar código gerado por IA.
- Avançar gradualmente no módulo de Manipulação do DOM.

### 17/12/2026

# Diário do Desenvolvedor

## Registro de evolução — 17/12/2026

### Etapa: Manipulação do DOM — Eventos e Delegação de Eventos

### 1. Conteúdos estudados

Nesta etapa, avancei nos estudos de JavaScript e Manipulação do DOM, aprofundando o funcionamento dos eventos e a interação entre elementos da página.

Trabalhei os seguintes conceitos:

- Eventos e `addEventListener()`.
- Callbacks e referências de funções.
- Parâmetros e argumentos.
- Arrow functions e utilização de `bind()`.
- Construção de funcionalidades interativas.
- Controle de estado utilizando variáveis booleanas.
- Separação de responsabilidades.
- Refatoração e organização do código.
- Objeto `event`.
- Diferença entre `target` e `currentTarget`.
- Propagação de eventos (Event Bubbling).
- `stopPropagation()` e `preventDefault()`.
- Delegação de Eventos (Event Delegation).
- Método `closest()`.
- Tratamento de retornos `null`.

### 2. Exercícios desenvolvidos

Durante os estudos, desenvolvi funcionalidades práticas para consolidar os conceitos.

Entre elas:

- Sistema de curtir e descurtir.
- Exibição e ocultação de conteúdo.
- Contador com incrementos diferentes e opção de zerar.
- Apresentação de dados de perfil.
- Alternância entre exibição e ocultação de informações.
- Identificação de elementos por meio do objeto `event`.
- Captura de eventos utilizando um listener no elemento pai.

### 3. Aprendizados importantes

Um dos principais aprendizados foi compreender que uma função pode ser passada como referência para outra função e executada somente quando determinado evento acontece.

Também compreendi melhor a diferença entre executar uma função e passar sua referência.

Outro avanço importante foi perceber como o estado lógico de uma aplicação precisa permanecer consistente com o que está sendo apresentado na interface.

Nos estudos sobre propagação, compreendi como um evento iniciado em um elemento pode chegar aos seus ancestrais.

Isso abriu caminho para entender a Delegação de Eventos, que permite trabalhar com um único listener para vários elementos descendentes.

### 4. Dificuldades e resolução de problemas

Durante a implementação da lista de tarefas, encontrei um erro relacionado ao uso de `closest()`.

O método retornava `null` quando o elemento clicado não possuía uma `<li>` correspondente entre seus ancestrais.

Ao tentar acessar `textContent` desse resultado, o JavaScript gerava um `TypeError`.

Consegui identificar a origem do problema e aplicar uma condição `if/else` para verificar se o elemento havia sido encontrado.

Também percebi que uma condição `else` não identifica automaticamente um botão específico. Ela apenas representa o caminho alternativo quando a condição anterior não é satisfeita.

Esse exercício reforçou a importância de compreender exatamente o que cada condição está verificando.

### 5. Evolução da autonomia

Estou avançando na capacidade de combinar diferentes recursos da linguagem para construir funcionalidades.

Meu objetivo não é apenas memorizar métodos, mas compreender:

- Por que utilizar determinado método.
- Quando utilizá-lo.
- Qual resultado ele retorna.
- Quais situações podem provocar erros.
- Como organizar o código para facilitar sua manutenção.

Também estou desenvolvendo o hábito de investigar mensagens do console e procurar a causa dos erros antes de modificar o código.

### 6. Próximo objetivo

Concluir o exercício de Delegação de Eventos, identificando corretamente o botão de exclusão e implementando a remoção de tarefas.

Depois disso, continuar a sequência do módulo de Manipulação do DOM.

### 7. Observação

A Delegação de Eventos ainda está em desenvolvimento. O exercício não foi concluído e será retomado na próxima sessão.