const pilares = [
  {
    title: 'Missao',
    description:
      'Traduzir objetivos de negocio em experiencias digitais intuitivas e bonitas.',
  },
  {
    title: 'Visao',
    description:
      'Ser referencia em projetos web criativos para pequenas e medias empresas.',
  },
  {
    title: 'Valores',
    description:
      'Empatia, colaboracao, qualidade tecnica e compromisso com resultados reais.',
  },
]

function Sobre() {
  return (
    <section className="page reveal">
      <h1>Sobre nos</h1>
      <p className="page-description">
        O Atelie Lumina nasceu para unir estrategia, design e tecnologia. Atuamos
        com uma abordagem proxima do cliente, entendendo cada desafio antes de
        desenvolver a solucao.
      </p>

      <div className="grid-cards">
        {pilares.map((item) => (
          <article key={item.title} className="feature-card reveal">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Sobre