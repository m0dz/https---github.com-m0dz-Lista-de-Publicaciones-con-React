import PostList from './components/PostList'

function App() {
  return (
    <>
      {/* Background Signature */}
      <div className="flash-bg"></div>

      {/* Header */}
      <header className="container py-5 py-md-6 mb-4 mb-md-5 position-relative">
        <div className="row justify-content-center text-center">
          <div className="col-lg-10">
            {/* Badge Protocolo */}
            <div className="d-inline-flex align-items-center px-3 py-2 rounded-pill border mb-4 badge-glow"
              style={{ borderColor: 'rgba(99, 102, 241, 0.4)', background: 'rgba(99, 102, 241, 0.1)' }}>
              <span className="w-2 h-2 rounded-circle bg-indigo-500 animate-pulse me-2"
                style={{ backgroundColor: '#6366f1', animation: 'pulse 2s infinite' }}></span>
              <span className="font-mono text-uppercase" style={{ fontSize: '0.65rem', color: '#a5b4fc', fontWeight: 700 }}>
                React: API_lista_de_Posteos
              </span>
            </div>

            {/* Título Principal */}
            <h1 className="display-4 display-md-1 fw-extrabold mb-3 lh-1" style={{ letterSpacing: '-0.03em' }}>
              RANDOM ACCESS <br className="d-none d-md-block" />
              <span className="gradient-text luminous-text">API REACT</span>
            </h1>

            {/* Descripción */}
            <p className="lead text-secondary mb-0 mx-auto" style={{ maxWidth: '600px', fontWeight: 300 }}>
              Proyecto para Generation Chile, Cohorte24 JavaScript FullStack con React y NodeJS. Consume la API de JSONPlaceholder para mostrar una lista de posteos con un diseño moderno y responsivo.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container pb-5">
        <PostList />
      </main>

      {/* Footer */}
      <footer className="border-top py-4 mt-5" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className="row align-items-center justify-content-between flex-column flex-md-row gap-3">
            <small className="font-mono text-muted mb-2 mb-md-0" style={{ letterSpacing: '0.2em', fontSize: '0.65rem' }}>
              DESIÑADO POR MAURICIO DÍAZ / {new Date().getFullYear()}
            </small>

          </div>
        </div>
      </footer>
    </>
  )
}

export default App