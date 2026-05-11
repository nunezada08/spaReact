import FeatureCard from '../components/FeatureCard';

const servicos = [
    {
        icon: 'TCG',
        title: 'Cartas e boosters',
        description: 'Pacotes para abertura, reposicao de colecao e caixas tematicas de eventos.',
    },
    {
        icon: 'KIT',
        title: 'Kits de treino',
        description: 'Sleeves, organizadores, fichas e acessorios para montar sua bancada.',
    },
    {
        icon: 'BOX',
        title: 'Boxes colecionaveis',
        description: 'Edicoes especiais com itens de destaque para vitrines e presentes.',
    },
    {
        icon: 'VIP',
        title: 'Reservas e pedidos VIP',
        description: 'Separacao antecipada de lancamentos e atendimento para itens raros.',
    },
];

function Servicos() {
    return (
        <section className="page reveal">
            <p className="eyebrow">Colecoes em destaque</p>
            <h1>Produtos e kits pensados para cada tipo de treinador.</h1>
            <p className="page-description">
                Monte sua compra por categoria e encontre cartas, caixas e acessorios em poucos
                cliques.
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
    );
}

export default Servicos;
