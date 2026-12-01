import { useState } from 'react'
import heroImg from './assets/hero-crianza.jpg'
import ayudaImg from './assets/ayuda-familia.jpg'
import {
  parentingPillars,
  violenceTypes,
  everydayCases,
  mythsAndFacts,
  nonViolenceHabits
} from './data/rightsData'
import RightModal from './components/RightModal'
import './App.css'

function App() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [activeCaseId, setActiveCaseId] = useState(everydayCases[0].id)
  const [checkedHabits, setCheckedHabits] = useState({})

  const toggleHabit = (id) => {
    setCheckedHabits((prev) => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const completedCount = Object.values(checkedHabits).filter(Boolean).length
  const currentCase = everydayCases.find((c) => c.id === activeCaseId) || everydayCases[0]

  return (
    <div className="page-wrapper">
      {/* Banner Superior de Concientización */}
      <div className="top-banner">
        <span>🛑 Cero violencia infantil: los golpes, gritos y humillaciones no educan; rompen la confianza y dañan el desarrollo.</span>
      </div>

      {/* Navegación */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#" className="brand">
            <span className="brand-icon">🌱</span>
            <div className="brand-text">
              <span className="brand-title">Niñez Segura</span>
              <span className="brand-subtitle">Crianza Respetuosa & Prevención de Violencia</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#hero">Inicio</a>
            <a href="#crianza">Crianza Respetuosa</a>
            <a href="#violencia">Tipos de Violencia</a>
            <a href="#situaciones">¿Qué hacer sin violencia?</a>
            <a href="#mitos">Mitos y Realidades</a>
            <a href="#compromiso">Compromiso</a>
            <a href="#ayuda" className="nav-btn">Líneas de Ayuda</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-intro">
              <div className="badge-pill">
                <span className="pill-dot"></span>
                <span>Protección Integral · Cero Castigo Corporal · Crianza con Ternura</span>
              </div>

              <h1 className="hero-title">
                Educar con <span className="highlight-lilac">Amor y Respeto</span>: Protegiendo a la Niñez de la <span className="highlight-celeste">Violencia</span>
              </h1>

              <p className="hero-description">
                Poner límites claros no requiere gritos, palmadas ni amenazas. Descubre cómo construir un hogar seguro donde niñas y niños crezcan con apego seguro, inteligencia emocional y libres de cualquier manifestación de violencia física o verbal.
              </p>

              <div className="hero-actions">
                <a href="#situaciones" className="btn btn-primary">
                  ¿Qué hacer en vez de pegar o gritar? ➜
                </a>
                <a href="#crianza" className="btn btn-secondary">
                  Pilares de la Crianza Respetuosa
                </a>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span className="stat-number">0 Golpes</span>
                <span className="stat-label">El castigo físico enseña miedo, nunca autocontrol</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Cero tolerancia al maltrato y gritos humillantes</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-card">
                <span className="stat-number">Apego</span>
                <span className="stat-label">Vínculo seguro que previene traumas futuros</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src={heroImg}
                alt="Madre arrodillada a la altura de su hijo sosteniendo sus manos con amor y sonriendo frente a frente"
                className="hero-img"
              />
              <div className="floating-badge badge-top-right">
                <span className="badge-icon">💖</span>
                <div>
                  <strong>Límites con Ternura</strong>
                  <p>Firmeza sin agresión</p>
                </div>
              </div>
              <div className="floating-badge badge-bottom-left">
                <span className="badge-icon">🛡️</span>
                <div>
                  <strong>Hogar sin Violencia</strong>
                  <p>Espacio seguro y protegido</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 1: Pilares de la Crianza Respetuosa */}
      <section id="crianza" className="section-crianza">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-lilac">Fundamentos de la Crianza Positiva</span>
            <h2>Los 4 Pilares de la Crianza Respetuosa</h2>
            <p className="section-subtitle">
              La crianza respetuosa no es permisividad ni falta de reglas: es educar con estructura, límites firmes y empatía profunda, reconociendo a la niña y al niño como sujetos plenos de derechos.
            </p>
          </div>

          <div className="pillars-grid">
            {parentingPillars.map((p) => (
              <div
                key={p.id}
                className={`pillar-card ${p.theme === 'lilac' ? 'theme-lilac' : 'theme-celeste'}`}
              >
                <div className="card-media">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    className="card-media-img"
                    style={{ objectPosition: p.imagePosition || 'center 20%' }}
                  />
                  <span className="card-media-pill">{p.theme === 'lilac' ? 'Conexión' : 'Estructura'}</span>
                  <span className="card-media-icon">{p.icon}</span>
                </div>

                <div className="card-body-inner">
                  <h3 className="pillar-title">{p.title}</h3>
                  <p className="pillar-subtitle">{p.subtitle}</p>
                  <p className="pillar-summary">{p.summary}</p>

                  <div className="pillar-actions-preview">
                    <strong>Pautas clave:</strong>
                    <ul>
                      {p.actions.map((act, idx) => (
                        <li key={idx}>✓ {act}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className="pillar-more-btn"
                    onClick={() => setSelectedItem(p)}
                  >
                    Saber más sobre este pilar ➜
                  </button>

                  <blockquote className="pillar-quote">
                    "{p.quote}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección 2: Prevención de la Violencia y Señales de Alerta */}
      <section id="violencia" className="section-violencia">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-celeste">Identificar para Proteger</span>
            <h2>Prevención de Violencias contra la Primera Infancia y la Niñez</h2>
            <p className="section-subtitle">
              La violencia hacia la niñez no solo ocurre con golpes visibles; también se manifiesta en palabras que humillan y en la negligencia cotidiana. Conocer sus formas es el primer paso para erradicarla.
            </p>
          </div>

          <div className="violence-grid">
            {violenceTypes.map((v) => (
              <div
                key={v.id}
                className={`violence-card ${v.theme === 'lilac' ? 'theme-lilac' : 'theme-celeste'}`}
              >
                <div className="card-media">
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    className="card-media-img"
                    style={{ objectPosition: v.imagePosition || 'center 20%' }}
                  />
                  <span className="violence-badge card-media-badge">{v.badge}</span>
                  <span className="card-media-icon">{v.icon}</span>
                </div>

                <div className="card-body-inner">
                  <h3 className="violence-title">{v.title}</h3>
                  <p className="violence-desc">{v.description}</p>

                  <div className="violence-impact">
                    <strong>Impacto biológico y emocional:</strong>
                    <p>{v.impact}</p>
                  </div>

                  <div className="violence-signs">
                    <strong>Señales de alerta:</strong>
                    <ul>
                      {v.signs.map((s, idx) => (
                        <li key={idx}>⚠️ {s}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    className="violence-more-btn"
                    onClick={() => setSelectedItem(v)}
                  >
                    Detalles y cómo actuar ➜
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección 3: Situaciones Cotidianas: ¿Qué hacer en vez de pegar o gritar? */}
      <section id="situaciones" className="section-situaciones">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-lilac">Herramienta Práctica</span>
            <h2>Situaciones Cotidianas: ¿Qué Hacer en Lugar de Pegar o Gritar?</h2>
            <p className="section-subtitle">
              Comprender el comportamiento infantil transforma los momentos difíciles en oportunidades de aprendizaje mutuo sin recurrir a la agresión.
            </p>

            <div className="case-tab-buttons">
              {everydayCases.map((c) => (
                <button
                  key={c.id}
                  className={`case-tab-btn ${activeCaseId === c.id ? 'active' : ''}`}
                  onClick={() => setActiveCaseId(c.id)}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div className="case-display-card">
            <div className="case-scenario-box">
              <span className="scenario-label">Escenario real:</span>
              <p className="scenario-text">"{currentCase.situation}"</p>
            </div>

            <div className="case-comparison-grid">
              {/* Lado Tradicional / Violento */}
              <div className="comparison-side side-negative">
                <div className="side-header">
                  <span className="side-icon">❌</span>
                  <h3>Reacción Tradicional / Violenta</h3>
                </div>
                <div className="side-body">
                  <p className="side-action">{currentCase.traditionalWay}</p>
                  <div className="side-consequence">
                    <strong>Consecuencia real en el niño:</strong>
                    <p>{currentCase.traditionalEffect}</p>
                  </div>
                </div>
              </div>

              {/* Lado Respetuoso / Preventivo */}
              <div className="comparison-side side-positive">
                <div className="side-header">
                  <span className="side-icon">✅</span>
                  <h3>Respuesta con Crianza Respetuosa</h3>
                </div>
                <div className="side-body">
                  <p className="side-action">{currentCase.respectfulWay}</p>
                  <div className="side-consequence">
                    <strong>Por qué funciona y educa:</strong>
                    <p>{currentCase.respectfulEffect}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 4: Mitos y Realidades */}
      <section id="mitos" className="section-mitos">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag tag-celeste">Desmontando Creencias</span>
            <h2>Mitos y Realidades sobre la Violencia y la Disciplina</h2>
            <p className="section-subtitle">
              Durante generaciones se han justificado los castigos físicos y humillaciones con frases populares. La neurociencia y la psicología infantil nos muestran la realidad.
            </p>
          </div>

          <div className="myths-grid">
            {mythsAndFacts.map((m) => (
              <div key={m.id} className="myth-card">
                <div className="myth-top">
                  <span className="myth-label">Mito Común:</span>
                  <p className="myth-text">{m.myth}</p>
                </div>
                <div className="fact-bottom">
                  <span className="fact-label">Realidad Científica y Afectiva:</span>
                  <p className="fact-text">{m.fact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección 5: Compromiso "Hogar Libre de Violencia" */}
      <section id="compromiso" className="section-compromiso">
        <div className="container">
          <div className="compromiso-wrapper">
            <div className="compromiso-info">
              <span className="section-tag tag-lilac">Compromiso Familiar</span>
              <h2>Pacto por un Hogar Seguro y sin Violencia</h2>
              <p>
                La prevención comienza con decisiones conscientes cada día. Marca los compromisos que estás aplicando o deseas incorporar en tu hogar para transformar la crianza:
              </p>

              <div className="progress-box">
                <div className="progress-header">
                  <span>Compromisos asumidos:</span>
                  <strong>{completedCount} de {nonViolenceHabits.length}</strong>
                </div>
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${(completedCount / nonViolenceHabits.length) * 100}%` }}
                  ></div>
                </div>
                {completedCount === nonViolenceHabits.length && (
                  <p className="congrats-msg">🎉 ¡Maravilloso! Tu hogar es un espacio seguro de amor, respeto y protección incondicional.</p>
                )}
              </div>
            </div>

            <div className="habits-list">
              {nonViolenceHabits.map((h) => {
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

      {/* Sección 6: Rutas de Protección y Ayuda */}
      <section id="ayuda" className="section-help">
        <div className="container">
          <div className="help-card">
            <div className="help-content">
              <span className="help-tag">🛡️ Actuemos por su Seguridad</span>
              <h2>¿Sospechas o presencias violencia hacia un menor?</h2>
              <p>
                Guardar silencio ante el maltrato infantil es ser cómplice. Si eres testigo o estás viviendo una situación de estrés desbordante en tu rol de cuidado, existen redes gratuitas de protección, asesoría legal y apoyo psicológico.
              </p>

              <div className="help-channels">
                <div className="channel-box">
                  <span className="channel-icon">📞</span>
                  <div>
                    <strong>Líneas Gratuitas de Emergencia y Protección</strong>
                    <p>Marca 911 / 100 (Atención 24/7 para emergencias de violencia infantil)</p>
                  </div>
                </div>
                <div className="channel-box">
                  <span className="channel-icon">🏛️</span>
                  <div>
                    <strong>Defensorías Municipales y de la Niñez</strong>
                    <p>Orientación para resolución pacífica de conflictos y medidas de protección</p>
                  </div>
                </div>
                <div className="channel-box">
                  <span className="channel-icon">🧠</span>
                  <div>
                    <strong>Apoyo Psicológico para Padres y Cuidadores</strong>
                    <p>Aprender a gestionar la frustración adulta es el mejor escudo para los niños</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="help-card-side">
              <div className="help-photo-box">
                <img
                  src={ayudaImg}
                  alt="Familia y comunidad sonriendo y protegiendo con cariño a un niño pequeño"
                  className="help-photo-img"
                />
              </div>
              <div className="help-callout">
                <h3>El Principio de Interés Superior</h3>
                <p>
                  "Los Estados Partes adoptarán todas las medidas legislativas, administrativas, sociales y educativas apropiadas para <strong>proteger al niño contra toda forma de perjuicio o abuso físico o mental</strong>, descuido o trato negligente, malos tratos o explotación."
                </p>
                <span className="callout-source">— Art. 19 de la Convención sobre los Derechos del Niño</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal interactivo */}
      <RightModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-icon">🌱</span>
              <span className="brand-title">Niñez Segura</span>
            </div>
            <p>
              Iniciativa dedicada a la erradicación del castigo corporal, la prevención de todas las violencias infantiles y la promoción activa de la crianza respetuosa con ternura.
            </p>
          </div>

          <div className="footer-links-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#hero">Inicio</a></li>
              <li><a href="#crianza">Crianza Respetuosa</a></li>
              <li><a href="#violencia">Tipos de Violencia</a></li>
              <li><a href="#situaciones">Casos Cotidianos</a></li>
              <li><a href="#mitos">Mitos y Realidades</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Valores Clave</h4>
            <ul>
              <li><a href="#crianza">Cero Golpes ni Gritos</a></li>
              <li><a href="#crianza">Límites con Ternura</a></li>
              <li><a href="#violencia">Protección Oportuna</a></li>
              <li><a href="#ayuda">Denuncia y Ayuda</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Niñez Segura · Por una infancia libre de violencia y llena de respeto y amor.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
