import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'

const homeCards = [
  {
    icon: '01',
    title: 'Sites Institucionais',
    description:
      'Criamos paginas elegantes para apresentar sua empresa com clareza e identidade forte.',
  },
  {
    icon: '02',
    title: 'Landing Pages',
    description:
      'Paginas de campanha focadas em conversao para lancamentos, eventos e captacao de leads.',
  },
  {
    icon: '03',
    title: 'Experiencias Interativas',
    description:
      'Interfaces modernas com navegacao fluida, animacoes leves e foco em usabilidade.',
  },
]

function Home() {
  return (
    <section className="page reveal">
      <div className="hero-section">
        <p className="eyebrow">Bem-vindo ao Atelie Lumina</p>
        <h1>Design digital com navegacao rapida e sem recarregar pagina</h1>
        <p>
          Somos uma agencia ficticia especializada em construir presencas digitais
          memoraveis para negocios locais e criativos.
        </p>
        <Link to="/servicos" className="btn-primary">
          Conheca nossos servicos
        </Link>
      </div>

      <div className="grid-cards">
        {homeCards.map((card) => (
          <FeatureCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Home