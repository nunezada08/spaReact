import FeatureCard from '../components/FeatureCard'

const posts = [
  {
    icon: '01',
    title: 'Como criar uma home que converte',
    description:
      'Dicas praticas para estruturar titulo, prova social e chamada para acao.',
  },
  {
    icon: '02',
    title: 'Paleta de cores para negocios locais',
    description:
      'Entenda como escolher combinacoes de cor que reforcam confianca e identidade.',
  },
  {
    icon: '03',
    title: 'UX para formularios simples',
    description:
      'Pequenos ajustes de layout e texto que aumentam a taxa de preenchimento.',
  },
]

function Blog() {
  return (
    <section className="page reveal">
      <h1>Blog</h1>
      <p className="page-description">
        Conteudos rapidos com insights de design, estrategia digital e experiencia
        do usuario.
      </p>

      <div className="grid-cards">
        {posts.map((post) => (
          <FeatureCard
            key={post.title}
            icon={post.icon}
            title={post.title}
            description={post.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Blog