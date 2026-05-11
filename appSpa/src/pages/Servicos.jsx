import FeatureCard from '../components/FeatureCard'

const servicos = [
  {
    icon: 'A',
    title: 'Planejamento de Marca',
    description:
      'Definimos tom de voz, publico e posicionamento para orientar o projeto digital.',
  },
  {
    icon: 'B',
    title: 'UI Design Personalizado',
    description:
      'Criamos layouts exclusivos com foco em legibilidade, identidade e conversao.',
  },
  {
    icon: 'C',
    title: 'Desenvolvimento Front-end',
    description:
      'Implementamos interfaces modernas e responsivas com React e boas praticas.',
  },
  {
    icon: 'D',
    title: 'Otimizacao de Performance',
    description:
      'Melhoramos carregamento e experiencia de uso para manter visitantes engajados.',
  },
]

function Servicos() {
  return (
    <section className="page reveal">
      <h1>Nossos servicos</h1>
      <p className="page-description">
        Oferecemos um processo completo: da estrategia ao desenvolvimento final,
        sempre com comunicacao transparente.
      </p>

      <div className="grid-cards">
        {servicos.map((servico) => (
          <FeatureCard
            key={servico.title}
            icon={servico.icon}
            title={servico.title}
            description={servico.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Servicos