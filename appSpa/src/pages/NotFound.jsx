import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page page-center reveal">
      <p className="error-code">404</p>
      <h1>Pagina nao encontrada</h1>
      <p className="page-description">
        O caminho acessado nao existe ou foi movido para outra rota.
      </p>
      <Link to="/" className="btn-primary">
        Voltar para Home
      </Link>
    </section>
  )
}

export default NotFound