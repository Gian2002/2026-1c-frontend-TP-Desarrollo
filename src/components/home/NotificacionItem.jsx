import Icon from '../icon/Icon';

import './NotificacionItem.css';

export default function NotificacionItem({ notificacion }) {
  const { icono, variant, leida, titulo, detalle, tiempo } = notificacion;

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
        <p>{detalle}</p>
      </div>

      <div className="home-nrow__time">{tiempo}</div>

      <button type="button" className="home-nrow__action">
        Ver detalles<span className="sr-only"> de {titulo}</span>
      </button>
    </div>
  );
}
