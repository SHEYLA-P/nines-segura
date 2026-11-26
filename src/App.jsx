import { useState } from 'react'
import { rightsList, habitsList } from './data/rightsData'
import RightModal from './components/RightModal'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('todos')
  const [checkedHabits, setCheckedHabits] = useState({})
  const [selectedRight, setSelectedRight] = useState(null)

  const toggleHabit = (id) => {
    setCheckedHabits((prev) => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const completedCount = Object.values(checkedHabits).filter(Boolean).length

  const filteredRights = activeTab === 'todos'
    ? rightsList
    : rightsList.filter((item) => item.category === activeTab || item.category === 'todos')

  return (
    <div className="page-wrapper">
      {/* Barra superior de mensaje */}
      <div className="top-banner">
        <span>✨ Garantizar los derechos en la primera infancia es la base de un mundo más justo y humano.</span>
      </div>

      {/* Navegación Principal */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#" className="brand">
            <span className="brand-icon">🌱</span>
            <div className="brand-text">
              <span className="brand-title">Niñez Segura</span>
              <span className="brand-subtitle">Primera Infancia & Niñez</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#hero">Inicio</a>
            <a href="#primera-infancia">Primera Infancia</a>
            <a href="#derechos">Derechos</a>
            <a href="#decalogo">Crianza Amorosa</a>
            <a href="#contacto" className="nav-btn">Líneas de Ayuda</a>
          </nav>
        </div>
      </header>

      {/* Sección Hero */}
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="badge-pill">
              <span className="pill-dot"></span>
              <span>Protección, Amor y Juego para Cada Etapa</span>
            </div>

            <h1 className="hero-title">
              Cuidemos los <span className="highlight-lilac">Derechos</span> de la <span className="highlight-celeste">Primera Infancia</span> y la Niñez
            </h1>

            <p className="hero-description">
              Desde los primeros latidos hasta la adolescencia, cada niña y niño merece crecer en un entorno seguro, saludable y estimulante donde sus derechos sean respetados sin distinción.
            </p>

            <div className="hero-actions">
              <a href="#derechos" className="btn btn-primary">
                Explorar Derechos Fundamentales ➜
              </a>
              <a href="#primera-infancia" className="btn btn-secondary">
                ¿Qué es Primera Infancia?
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span className="stat-number">1.000</span>
                <span className="stat-label">Días clave de neurodesarrollo temprano</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Derecho a vivir sin violencia ni maltrato</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-card">
                <span className="stat-number">Juego</span>
                <span className="stat-label">Herramienta central de aprendizaje</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=900&q=80"
                alt="Niños felices jugando y sonriendo al aire libre"
                className="hero-img"
              />
              <div className="floating-badge badge-top-right">
                <span className="badge-icon">💖</span>
                <div>
                  <strong>Apego Seguro</strong>
                  <p>Amor incondicional</p>
                </div>
              </div>
              <div className="floating-badge badge-bottom-left">
                <span className="badge-icon">🎨</span>
                <div>
                  <strong>Juego Libre</strong>
                  <p>Aprender sonriendo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Primera Infancia (0 a 5 años) */}
      <section id="primera-infancia" className="section-infancia">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-lilac">Etapa Crucial</span>
            <h2>La Primera Infancia: Los Primeros 5 Años de Vida</h2>
            <p className="section-subtitle">
              Durante la primera infancia se forman más de 1 millón de nuevas conexiones neuronales por segundo. Es la ventana de oportunidad más trascendental en el desarrollo humano.
            </p>
          </div>

          <div className="infancia-grid">
            <div className="infancia-card card-lilac">
              <div className="infancia-icon-box">🧠</div>
              <h3>Desarrollo Cerebral Acelerado</h3>
              <p>
                El 90% del cerebro humano se desarrolla antes de los 5 años. Las caricias, las palabras cariñosas y la lectura temprana construyen la arquitectura cerebral para toda la vida.
              </p>
              <div className="infancia-pill">Estimulación Temprana</div>
            </div>

            <div className="infancia-card card-celeste">
              <div className="infancia-icon-box">🍼</div>
              <h3>Salud y Nutrición Integral</h3>
              <p>
                La lactancia materna exclusiva durante los primeros 6 meses y complementaria hasta los 2 años, junto a controles de crecimiento, previenen la desnutrición y fortalecen las defensas.
              </p>
              <div className="infancia-pill">Cuidado Prenatal y Pediátrico</div>
            </div>

            <div className="infancia-card card-lilac">
              <div className="infancia-icon-box">🧸</div>
              <h3>Vínculo de Apego y Protección</h3>
              <p>
                Los niños que crecen en un hogar con figuras de cuidado sensibles y predecibles desarrollan mayor resiliencia emocional, autoconfianza y empatía social.
              </p>
              <div className="infancia-pill">Crianza Afectuosa</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Derechos Fundamentales */}
      <section id="derechos" className="section-derechos">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-celeste">Convención sobre los Derechos del Niño</span>
            <h2>Derechos Fundamentales que Debemos Garantizar</h2>
            <p className="section-subtitle">
              Todos los niños y niñas tienen los mismos derechos sin distinción de origen, género, condición socioeconómica o credo.
            </p>

            <div className="tab-filters">
              <button
                className={`tab-btn ${activeTab === 'todos' ? 'active' : ''}`}
                onClick={() => setActiveTab('todos')}
              >
                Todos los Derechos
              </button>
              <button
                className={`tab-btn ${activeTab === 'infancia' ? 'active' : ''}`}
                onClick={() => setActiveTab('infancia')}
              >
                🌸 Primera Infancia (0 - 5 años)
              </button>
              <button
                className={`tab-btn ${activeTab === 'ninez' ? 'active' : ''}`}
                onClick={() => setActiveTab('ninez')}
              >
                🪁 Niñez (6 - 12 años)
              </button>
            </div>
          </div>

          <div className="rights-grid">
            {filteredRights.map((item) => (
              <div
                key={item.id}
                className={`right-card ${item.theme === 'lilac' ? 'theme-lilac' : 'theme-celeste'}`}
              >
                <div className="right-card-media">
                  <img src={item.image} alt={item.title} className="right-card-img" />
                  <span className="right-category-badge">{item.badge}</span>
                  <span className="right-icon-floating">{item.icon}</span>
                </div>

                <div className="right-card-body">
                  <h3 className="right-title">{item.title}</h3>
                  <p className="right-tagline">{item.tagline}</p>
                  <p className="right-description">{item.description}</p>

                  <div className="right-actions-list">
                    <strong>¿Cómo lo protegemos?:</strong>
                    <ul>
                      {item.actions.map((act, idx) => (
                        <li key={idx}>✓ {act}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className="right-more-btn"
                    onClick={() => setSelectedRight(item)}
                  >
                    Ver detalles completos ➜
                  </button>

                  <blockquote className="right-quote">
                    "{item.quote}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal para detalles del derecho seleccionado */}
      <RightModal
        right={selectedRight}
        onClose={() => setSelectedRight(null)}
      />

      {/* Sección: Decálogo de Crianza con Ternura */}
      <section id="decalogo" className="section-decalogo">
        <div className="container">
          <div className="decalogo-wrapper">
            <div className="decalogo-info">
              <span className="section-tag tag-lilac">Compromiso Diario</span>
              <h2>Decálogo de la Crianza con Ternura y Respeto</h2>
              <p>
                Proteger a la niñez comienza en casa. Marca los compromisos que practicas con tus hijas, hijos o en tu comunidad para evaluar tu entorno protector:
              </p>

              <div className="progress-box">
                <div className="progress-header">
                  <span>Hábitos completados:</span>
                  <strong>{completedCount} de {habitsList.length}</strong>
                </div>
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${(completedCount / habitsList.length) * 100}%` }}
                  ></div>
                </div>
                {completedCount === habitsList.length && (
                  <p className="congrats-msg">🎉 ¡Excelente! Estás construyendo un entorno altamente protector y lleno de amor.</p>
                )}
              </div>
            </div>

            <div className="habits-list">
              {habitsList.map((h) => {
                const isChecked = !!checkedHabits[h.id]
                return (
                  <div
                    key={h.id}
                    className={`habit-item ${isChecked ? 'checked' : ''}`}
                    onClick={() => toggleHabit(h.id)}
                  >
                    <div className="checkbox-custom">
                      {isChecked ? '✓' : ''}
                    </div>
                    <div className="habit-content">
                      <h4>{h.title}</h4>
                      <p>{h.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Alerta y Líneas de Ayuda */}
      <section id="contacto" className="section-help">
        <div className="container">
          <div className="help-card">
            <div className="help-content">
              <span className="help-tag">🛡️ Actuemos Juntos</span>
              <h2>¿Qué hacer si se vulneran los derechos de un niño?</h2>
              <p>
                La protección de los niños y niñas es una responsabilidad compartida. Ante cualquier sospecha de violencia, negligencia o maltrato, existen canales gratuitos, confidenciales y oficiales para denunciar y buscar asesoría.
              </p>

              <div className="help-channels">
                <div className="channel-box">
                  <span className="channel-icon">📞</span>
                  <div>
                    <strong>Línea Nacional de Emergencia</strong>
                    <p>Marca 911 / 100 para atención inmediata las 24 horas</p>
                  </div>
                </div>
                <div className="channel-box">
                  <span className="channel-icon">🏛️</span>
                  <div>
                    <strong>Defensorías de la Niñez</strong>
                    <p>Orientación legal y psicológica para familias y menores</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="help-card-side">
              <div className="help-callout">
                <h3>El Interés Superior de la Niñez</h3>
                <p>
                  En todas las medidas concernientes a los niños tomadas por instituciones públicas o privadas, una consideración primordial a que se atenderá será el <strong>interés superior del niño</strong>.
                </p>
                <span className="callout-source">— Art. 3 de la Convención sobre los Derechos del Niño</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-icon">🌱</span>
              <span className="brand-title">Niñez Segura</span>
            </div>
            <p>
              Iniciativa educativa y comunitaria para promover, defender y sensibilizar sobre los derechos de la primera infancia y de la niñez.
            </p>
          </div>

          <div className="footer-links-col">
            <h4>Secciones</h4>
            <ul>
              <li><a href="#hero">Inicio</a></li>
              <li><a href="#primera-infancia">Primera Infancia</a></li>
              <li><a href="#derechos">Derechos Fundamentales</a></li>
              <li><a href="#decalogo">Crianza con Respeto</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Derechos Clave</h4>
            <ul>
              <li><a href="#derechos">A la Vida y Salud</a></li>
              <li><a href="#derechos">Al Juego Libre</a></li>
              <li><a href="#derechos">A una Familia Amorosa</a></li>
              <li><a href="#derechos">Cero Violencia</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Niñez Segura. Creado con amor en tonos pastel lila y celeste para proteger el presente y futuro de la niñez.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
