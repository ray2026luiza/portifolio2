function Projetos() {

  const projetos = [
    {
      nome: "App Alerta Comunitário",
      descricao: "Aplicativo para ajudar a comunidade.",
      link: "#"
    },
    {
      nome: "Portfólio Web",
      descricao: "Site com HTML, CSS e JS.",
      link: "#"
    },
    {
      nome: "Sistema de Cadastro",
      descricao: "Formulário com validação.",
      link: "#"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>

      <div className="lista-projetos">
        {projetos.map((projeto, index) => (
          <div className="card" key={index}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link}>Ver projeto</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;