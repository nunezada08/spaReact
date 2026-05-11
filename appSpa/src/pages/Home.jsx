import { Link } from 'react-router-dom';

const categories = [
    {
        title: 'Cards',
        description: 'Cartas avulsas, boosters e coleções especiais.',
    },
    {
        title: 'Boxes',
        description: 'Caixas prontas para presente ou para aumentar a coleção.',
    },
    {
        title: 'Acessórios',
        description: 'Sleeves, organizadores e itens para guardar tudo com cuidado.',
    },
];

function Home() {
    return (
        <section className="page shop-page reveal">
            <div className="shop-hero">
                <div className="hero-copy">
                    <p className="eyebrow">Loja de Pokémon</p>
                    <h1>Uma loja simples para quem coleciona Pokémon.</h1>
                    <p className="page-description">
                        Aqui você encontra cards, boxes e acessórios sem complicação.
                    </p>

                    <div className="store-cta-row">
                        <Link to="/servicos" className="btn-primary">
                            Ver categorias
                        </Link>
                        <Link to="/contato" className="btn-secondary">
                            Falar com a loja
                        </Link>
                    </div>
                </div>
            </div>

            <div className="section-heading">
                <p className="eyebrow">Categorias</p>
                <h2>Escolha por tipo de produto.</h2>
            </div>

            <div className="product-grid">
                {categories.map((category) => (
                    <article key={category.title} className="product-card reveal">
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Home;
