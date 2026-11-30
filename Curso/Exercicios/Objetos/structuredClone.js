const usuario = {
  nome: "Henrique",
  idade: 36,
  endereco: {
    cidade: "Mangaratiba",
    estado: "Rio de Janeiro",
    logradouro: "Aenida Frei Afonso",
    numero: 13,
    complemento: "Apartamento 104",
  },
};

const copiaUsuario = structuredClone(usuario);

copiaUsuario.endereco.cidade = "Angra dos Reis";
copiaUsuario.idade = 35;

console.log(usuario.endereco.cidade);

console.log(copiaUsuario.endereco.cidade);

console.log(usuario.idade);

console.log(copiaUsuario.idade);

const usuario1 = {
  nome: "Henrique",
  idade: 36,

  cumprimentar: () => {
    return "Olá, Henrique";
  },
};

const copiaUsuario1 = {
  ...usuario1,
  cumprimentar: usuario1.cumprimentar,
};

console.log(copiaUsuario1.cumprimentar());

const usuario2 = {
  nome: "Henrique",
  idade: 36,

  endereco: {
    cidade: "Mangaratiba",
    estado: "RJ",
    logradouro: " Avenida Frei Afonso",
    numero: 13,
    complemento: " Apartamento: 104",
  },

  contato: {
    telefone: "21999999999",
    email: "henrique@email.com",
  },
};

const copiaUsuario2 = {
  ...usuario2,

  endereco: {
    ...usuario2.endereco,
  },
  contato: {
    ...usuario2.contato,
  },
};

console.log(copiaUsuario2);
copiaUsuario2.endereco.cidade = "Angra dos Reis";
copiaUsuario2.contato.telefone = "22988888888";
copiaUsuario2.nome = "Carlos";
console.log(usuario2.nome);
console.log(usuario2.endereco.cidade);
console.log(usuario2.contato.telefone);

const empresa = {
  nome: "Valcrio",
  endereco: {
    cidade: "Mangaratiba",
    estado: "RJ",
  },

  contato: {
    email: "contatohenriqueOliveira20@gmail.com",
    telefone: "2199999999",
  },
};

const copiaEmpresa = structuredClone(empresa);

copiaEmpresa.endereco.cidade = "Angra dos Reis";

copiaEmpresa.contato.telefone = "22999999999";

console.log(copiaEmpresa.endereco.cidade, copiaEmpresa.contato.telefone);
console.log(empresa.endereco.cidade);
console.log(empresa.contato.telefone);
