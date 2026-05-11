import { NavLink, Outlet } from 'react-router-dom';

const links = [
    { to: '/', label: 'Início' },
    { to: '/sobre', label: 'Sobre' },
    { to: '/servicos', label: 'Coleções' },
    { to: '/contato', label: 'Contato' },
    { to: '/blog', label: 'Novidades' },
    { to: '/404', label: 'Erro 404' },
];

function Layout() {
    return (
        <div className="site-shell">
            <header className="site-header">
                <div className="logo-wrap">
                    <span className="logo-mark" aria-hidden="true">
                        ⚪
                    </span>
                    <div>
                        <p className="logo-title">PokeMarket</p>
                        <p className="logo-subtitle">Loja simples de Pokémon</p>
                    </div>
                </div>

                <nav className="main-nav" aria-label="Menu principal">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                isActive ? 'nav-link active-link' : 'nav-link'
                            }>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </header>

            <main className="page-container">
                <div className="screen-shell">
                    <Outlet />
                </div>
            </main>

            <footer className="site-footer">
                <p>PokeMarket - cards, boxes e acessórios.</p>
                <p>{new Date().getFullYear()} - Loja feita para quem gosta de Pokémon.</p>
            </footer>
        </div>
    );
}

export default Layout;
