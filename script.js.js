// Array de projetos
const projetos = [
  {
    nome: "Projeto 1",
    descricao: "Meu primeiro projeto em HTML e CSS"
  },
  {
    nome: "Projeto 2",
    descricao: "Aplicação simples com JavaScript"
  },
  {
    nome: "Projeto 3",
    descricao: "Site responsivo"
  }
];

// Seleciona a div
const container = document.getElementById("lista-projetos");

// Renderiza os projetos
projetos.forEach(projeto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
  `;

  container.appendChild(card);
});