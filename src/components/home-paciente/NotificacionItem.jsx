import Icon from '../icon/Icon';

import './NotificacionItem.css';

export default function NotificacionItem({ notificacion, onVerDetalle }) {
  const { icono, variant, leida, titulo, tiempo, turnoId } = notificacion;

  return (
    <div className="home-nrow">
      <div className={`home-nrow__icon home-nrow__icon--${variant}`} aria-hidden="true">
        <Icon name={icono} size={18} />
      </div>

      <div className="home-nrow__body">
        <b>
          {!leida && (
            <span className="home-nrow__dot">
              <span className="sr-only">No leída: </span>
            </span>
          )}
          {titulo}
        </b>
      </div>

      <div className="home-nrow__time">{tiempo}</div>

      {turnoId && onVerDetalle && (
        <button
          type="button"
          className="home-nrow__action"
          onClick={() => onVerDetalle(turnoId)}
        >
          Ver turno<span className="sr-only"> del turno</span>
        </button>
      )}
    </div>
  );
}
