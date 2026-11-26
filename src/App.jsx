import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('todos')
  const [checkedHabits, setCheckedHabits] = useState({})
  const [selectedRight, setSelectedRight] = useState(null)

  const toggleHabit = (id) => {
    setCheckedHabits(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const completedCount = Object.values(checkedHabits).filter(Boolean).length

  const rightsList = [
    {
      id: 1,
      category: 'infancia',
      badge: 'Primera Infancia (0 - 5 años)',
      title: 'Derecho a la Vida, Salud y Nutrición',
      tagline: 'Crecer sanos, nutridos y con atención médica oportuna',
      description: 'Cada bebé y niña/niño pequeño tiene derecho a una atención prenatal de calidad, lactancia materna, vacunas al día, alimentación balanceada y un entorno higiénico que asegure su óptimo desarrollo físico y cerebral.',
      quote: 'Los primeros 1.000 días de vida definen la base de la salud para toda la existencia.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=700&q=80',
      icon: '🩺',
      theme: 'lilac',
      actions: ['Controles médicos periódicos', 'Esquema completo de vacunación', 'Alimentación nutritiva y agua potable']
    },
    {
      id: 2,
      category: 'todos',
      badge: 'Universal',
      title: 'Derecho a la Identidad y a una Familia',
      tagline: 'Tener un nombre, una nacionalidad y un hogar con amor',
      description: 'Desde el momento de nacer, todo niño debe ser registrado gratuitamente, tener un nombre propio, pertenecer a una nacionalidad y contar con el cuidado de una familia que le brinde apego seguro y afecto sincero.',
      quote: 'Una familia amorosa es el primer refugio y la mejor escuela de un niño.',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=700&q=80',
      icon: '🌸',
      theme: 'celeste',
      actions: ['Inscripción en el registro civil al nacer', 'Crecer bajo el calor de un hogar protector', 'Preservación de sus lazos familiares y culturales']
    },
    {
      id: 3,
      category: 'infancia',
      badge: 'Fundamental',
      title: 'Derecho al Juego y a la Recreación',
      tagline: 'Jugar no es perder el tiempo, es la forma en que los niños aprenden',
      description: 'El juego estimula la creatividad, la coordinación motriz, la gestión de emociones y la interacción con sus pares. La Convención sobre los Derechos del Niño reconoce el juego como un derecho vital innegociable.',
      quote: 'El juego es el trabajo más serio de la infancia.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=700&q=80',
      icon: '🪁',
      theme: 'lilac',
      actions: ['Espacios públicos seguros para jugar', 'Tiempo libre diario sin pantallas excesivas', 'Actividades artísticas, musicales y motoras']
    },
    {
      id: 4,
      category: 'ninez',
      badge: 'Niñez (6 - 12 años)',
      title: 'Derecho a la Educación Inclusiva y de Calidad',
      tagline: 'Descubrir el mundo a través del conocimiento y la curiosidad',
      description: 'Acceso a una educación gratuita, equitativa y adaptada a sus necesidades singulares. No solo transmite conocimientos, sino que enseña valores de empatía, convivencia pacífica, derechos humanos y respeto al medio ambiente.',
      quote: 'La educación es el boleto hacia un futuro lleno de oportunidades.',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80',
      icon: '📚',
      theme: 'celeste',
      actions: ['Ingreso universal a centros educativos', 'Apoyo psicopedagógico sin exclusión', 'Fomento de la lectura y el pensamiento crítico']
    },
    {
      id: 5,
      category: 'todos',
      badge: 'Protección Prioritaria',
      title: 'Derecho a la Protección contra la Violencia',
      tagline: 'Crecer libres de maltrato, humillación y explotación',
      description: 'Protección integral ante cualquier tipo de violencia física, psicológica, negligencia o acoso. Los niños merecen disciplina positiva basada en el diálogo y límites claros, nunca en el dolor ni el castigo corporal.',
      quote: 'Ninguna forma de violencia hacia un niño puede justificarse como método de crianza.',
      image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca56a?auto=format&fit=crop&w=700&q=80',
      icon: '🛡️',
      theme: 'lilac',
      actions: ['Crianza libre de castigos físicos o gritos', 'Detección temprana y denuncia del maltrato', 'Entornos escolares seguros y libres de acoso']
    },
    {
      id: 6,
      category: 'ninez',
      badge: 'Participación Ciudadana',
      title: 'Derecho a Expresarse y ser Escuchados',
      tagline: 'Su voz tiene valor en la familia, escuela y comunidad',
      description: 'Los niños tienen derecho a formarse su propio juicio, emitir su opinión libremente y a que sus puntos de vista sean tomados en cuenta en todas las decisiones que afecten sus vidas, según su edad y madurez.',
      quote: 'Escuchar a un niño con paciencia es enseñarle que su dignidad importa.',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&q=80',
      icon: '🗣️',
      theme: 'celeste',
      actions: ['Diálogo abierto en el hogar', 'Consejos consultivos estudiantiles e infantiles', 'Respeto genuino a sus opiniones y dudas']
    }
  ]

  const habits = [
    { id: 1, title: 'Validar sus emociones a diario', desc: 'Escuchar sus alegrías, frustraciones y temores sin juzgar ni minimizar lo que siente.' },
    { id: 2, title: 'Al menos 40 minutos de juego compartido', desc: 'Compartir juegos libres en el suelo o al aire libre, sin teléfonos ni distracciones.' },
    { id: 3, title: 'Corregir con firmeza y cariño', desc: 'Establecer límites claros sin usar gritos, humillaciones ni castigos físicos.' },
    { id: 4, title: 'Alimentación balanceada y descanso oportuno', desc: 'Respetar sus horarios de sueño y ofrecer frutas, verduras y agua fresca a diario.' },
    { id: 5, title: 'Leer un cuento o conversar antes de dormir', desc: 'Fomenta el lenguaje, estimula la imaginación y fortalece el apego seguro.' }
  ]

  const filteredRights = activeTab === 'todos'
    ? rightsList
    : rightsList.filter(item => item.category === activeTab || item.category === 'todos')

  return (
    <div className="page-wrapper">
      {/* Top Banner */}
      <div className="top-banner">
        <span>✨ Garantizar los derechos en la primera infancia es la base de un mundo más justo y humano.</span>
      </div>

      {/* Header / Navbar */}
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

      {/* Hero Section */}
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

      {/* Section: Primera Infancia (0 a 5 años) */}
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

      {/* Section: Derechos Fundamentales */}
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

                  <blockquote className="right-quote">
                    "{item.quote}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Decálogo de Crianza con Ternura */}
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
                  <strong>{completedCount} de {habits.length}</strong>
                </div>
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${(completedCount / habits.length) * 100}%` }}
                  ></div>
                </div>
                {completedCount === habits.length && (
                  <p className="congrats-msg">🎉 ¡Excelente! Estás construyendo un entorno altamente protector y lleno de amor.</p>
                )}
              </div>
            </div>

            <div className="habits-list">
              {habits.map((h) => {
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

      {/* Section: Alerta y Líneas de Ayuda */}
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
