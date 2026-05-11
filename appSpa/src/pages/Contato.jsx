function Contato() {
  return (
    <section className="page reveal">
      <h1>Contato</h1>
      <p className="page-description">
        Fale com o Atelie Lumina para tirar duvidas ou solicitar uma proposta.
      </p>

      <div className="contact-layout">
        <article className="contact-info feature-card">
          <h3>Informacoes de contato</h3>
          <p>Email: contato@atelielumina.com</p>
          <p>Telefone: (11) 4002-8922</p>
          <p>Endereco: Rua das Artes, 123 - Sao Paulo, SP</p>
        </article>

        <form className="contact-form feature-card" aria-label="Formulario de contato">
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" type="text" placeholder="Seu nome" />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="seuemail@dominio.com" />

          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows="5"
            placeholder="Digite sua mensagem"
          ></textarea>

          <button type="button" className="btn-primary">
            Enviar mensagem
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contato