// Array de projetos
const projetos = [
    {
        nome: "App Alerta Comunitário",
        descricao: "Aplicativo para ajudar a comunidade com alertas.",
        link: "#"
    },
    {
        nome: "Site de Portfólio",
        descricao: "Meu primeiro site usando HTML, CSS e JS.",
        link: "#"
    },
    {
        nome: "Sistema de Cadastro",
        descricao: "Projeto simples com formulário e validação.",
        link: "#"
    }
];

// Seleciona a div
const lista = document.getElementById("lista-projetos");

// Renderiza os projetos
projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}" target="_blank">Ver projeto</a>
    `;

    lista.appendChild(card);
});