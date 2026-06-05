import Icon from '../icon/Icon';

import './NotificacionItem.css';

export default function NotificacionItem({ notificacion }) {
  const { icono, variant, leida, titulo, detalle, tiempo } = notificacion;

  return (
    <div className="home-nrow">
      <div className={`home-nrow__icon home-nrow__icon--${variant}`}>
        <Icon name={icono} size={18} />
      </div>

      <div className="home-nrow__body">
        <b>
          {!leida && <span className="home-nrow__dot" />}
          {titulo}
        </b>
        <p>{detalle}</p>
      </div>

      <div className="home-nrow__time">{tiempo}</div>

      <a href="#ver" className="home-nrow__action" onClick={(e) => e.preventDefault()}>
        Ver detalles
      </a>
    </div>
  );
}
