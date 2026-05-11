const pilares = [
    {
        title: 'Missao',
        description:
            'Levar cards, itens e colecoes confiaveis para treinadores de todos os niveis.',
    },
    {
        title: 'Visao',
        description: 'Ser a loja favorita de quem procura novidades, raridades e kits completos.',
    },
    {
        title: 'Valores',
        description:
            'Cuidado no envio, curadoria de estoque e respeito a colecionadores e jogadores.',
    },
];

function Sobre() {
    return (
        <section className="page reveal">
            <p className="eyebrow">Sobre a loja</p>
            <h1>Uma vitrine criada para colecionadores e treinadores.</h1>
            <p className="page-description">
                A PokeMarket organiza lancamentos, boxes e acessorios em uma experiencia simples de
                navegar, com destaque para ofertas, reposicao rapida e kits prontos para presentear.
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
    );
}

export default Sobre;
