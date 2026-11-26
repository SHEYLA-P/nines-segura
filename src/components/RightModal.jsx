export default function RightModal({ right, onClose }) {
  if (!right) return null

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
          <div className="modal-icon-badge">{right.icon}</div>
          <div>
            <span className="modal-tag">{right.badge}</span>
            <h3 className="modal-title">{right.title}</h3>
          </div>
        </div>

        <div className="modal-body">
          <img
            src={right.image}
            alt={right.title}
            className="modal-img"
          />

          <p className="modal-tagline">{right.tagline}</p>
          <p className="modal-desc">{right.description}</p>
          <p className="modal-detail">{right.detail}</p>

          <div className="modal-actions-box">
            <h4>Acciones concretas para garantizarlo:</h4>
            <ul>
              {right.actions.map((act, idx) => (
                <li key={idx}>✓ {act}</li>
              ))}
            </ul>
          </div>

          <blockquote className="modal-quote">
            "{right.quote}"
          </blockquote>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>
            Entendido, ¡a proteger sus derechos! 🌸
          </button>
        </div>
      </div>
    </div>
  )
}
