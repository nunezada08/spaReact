function Contato() {
    return (
        <section className="page reveal">
            <p className="eyebrow">Atendimento</p>
            <h1>Fale com a PokeMarket e reserve seu pedido.</h1>
            <p className="page-description">
                Tire duvidas sobre estoque, prazos e lancamentos antes de finalizar sua compra.
            </p>

            <div className="contact-layout">
                <article className="contact-info feature-card">
                    <h3>Informacoes da loja</h3>
                    <p>Email: pedidos@pokemarket.com</p>
                    <p>Telefone: (11) 3456-7890</p>
                    <p>Endereco: Av. dos Treinadores, 151 - Sao Paulo, SP</p>
                </article>

                <form className="contact-form feature-card" aria-label="Formulario de contato">
                    <label htmlFor="nome">Nome</label>
                    <input id="nome" name="nome" type="text" placeholder="Seu nome" />

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="seuemail@dominio.com"
                    />

                    <label htmlFor="pedido">Pedido desejado</label>
                    <input
                        id="pedido"
                        name="pedido"
                        type="text"
                        placeholder="Ex: Starter Box Pikachu"
                    />

                    <label htmlFor="mensagem">Mensagem</label>
                    <textarea
                        id="mensagem"
                        name="mensagem"
                        rows="5"
                        placeholder="Digite sua mensagem ou duvida sobre estoque"></textarea>

                    <button type="button" className="btn-primary">
                        Enviar pedido
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contato;
