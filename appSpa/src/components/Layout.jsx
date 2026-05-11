import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/servicos', label: 'Servicos' },
  { to: '/contato', label: 'Contato' },
  { to: '/blog', label: 'Blog' },
]

function Layout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="logo-wrap">
          <span className="logo-mark" aria-hidden="true">
            AL
          </span>
          <div>
            <p className="logo-title">Atelie Lumina</p>
            <p className="logo-subtitle">Design e Solucoes Digitais</p>
          </div>
        </div>

        <nav className="main-nav" aria-label="Menu principal">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>Atelie Lumina - Experiencias web que aproximam marcas e pessoas.</p>
        <p>{new Date().getFullYear()} - Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default Layout