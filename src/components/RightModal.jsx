export default function RightModal({ item, onClose }) {
  if (!item) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ✕
        </button>

        <div className="modal-header">
          <div className="modal-icon-badge">{item.icon}</div>
          <div>
            <span className="modal-tag">{item.badge || 'Crianza Respetuosa'}</span>
            <h3 className="modal-title">{item.title}</h3>
          </div>
        </div>

        <div className="modal-body">
          {item.image && (
            <img
              src={item.image}
              alt={item.imageAlt || item.title}
              className="modal-img"
              style={{ objectPosition: item.imagePosition || 'center 20%' }}
            />
          )}

          {item.subtitle && <p className="modal-tagline">{item.subtitle}</p>}
          <p className="modal-desc">{item.summary || item.description}</p>

          {item.detail && (
            <div className="modal-detail">
              <strong>Profundización:</strong>
              <p>{item.detail}</p>
            </div>
          )}

          {item.impact && (
            <div className="modal-impact-box">
              <strong>Impacto en el desarrollo infantil:</strong>
              <p>{item.impact}</p>
            </div>
          )}

          {item.actions && (
            <div className="modal-actions-box">
              <h4>¿Cómo aplicarlo en el día a día?:</h4>
              <ul>
                {item.actions.map((act, idx) => (
                  <li key={idx}>✓ {act}</li>
                ))}
              </ul>
            </div>
          )}

          {item.signs && (
            <div className="modal-signs-box">
              <h4>Señales de alerta a observar:</h4>
              <ul>
                {item.signs.map((sign, idx) => (
                  <li key={idx}>⚠️ {sign}</li>
                ))}
              </ul>
            </div>
          )}

          {item.quote && (
            <blockquote className="modal-quote">
              "{item.quote}"
            </blockquote>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Entendido, ¡cuidemos con respeto y amor! 🌸
          </button>
        </div>
      </div>
    </div>
  )
}
