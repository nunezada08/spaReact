import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="page page-center reveal">
            <div className="not-found-card">
                <p className="eyebrow">Erro 404</p>
                <p className="error-code">404</p>
                <h1>Página não encontrada.</h1>
                <p className="page-description">A rota não existe ou foi movida.</p>
                <Link to="/" className="btn-primary">
                    Voltar para o início
                </Link>
            </div>
        </section>
    );
}

export default NotFound;
