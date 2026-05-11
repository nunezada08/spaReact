import FeatureCard from '../components/FeatureCard';

const posts = [
    {
        icon: '01',
        title: 'Lancamento da linha Scarlet',
        description: 'Novas caixas e bundles chegam com reposicao especial para esta semana.',
    },
    {
        icon: '02',
        title: 'Guia para montar seu deck',
        description:
            'Selecionamos itens e boosters que ajudam a iniciar ou reforcar sua estrategia.',
    },
    {
        icon: '03',
        title: 'Colecionaveis com melhor saida',
        description: 'Veja quais produtos ficaram em destaque entre treinadores e colecionadores.',
    },
];

function Blog() {
    return (
        <section className="page reveal">
            <p className="eyebrow">Novidades</p>
            <h1>Atualizacoes sobre reposicoes, lancamentos e kits especiais.</h1>
            <p className="page-description">
                Acompanhe alertas de estoque, dicas de compra e selecoes feitas pela equipe da
                PokeMarket.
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
    );
}

export default Blog;
