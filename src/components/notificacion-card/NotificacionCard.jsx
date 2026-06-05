import Card from '../card/Card';
import Icon from '../icon/Icon';
import Button from '../button/Button';

import './notificacionCard.css';

export default function NotificacionCard({ notificacion, onMarcarLeida }) {
  const { id, remitente, mensaje, leida, fecha } = notificacion;

  return (
    <Card className={`notificacion-card ${!leida ? 'notificacion-card--nueva' : ''}`}>
      <div className="notificacion-card__icon">
        <Icon name="bell" size={24} />
      </div>
      
      <div className="notificacion-card__content">
        <div className="notificacion-card__header">
          <strong>{remitente}</strong>
          <span className="notificacion-card__fecha">{fecha}</span>
        </div>
        <p className="notificacion-card__mensaje">{mensaje}</p>
      </div>

      {!leida && (
        <div className="notificacion-card__actions">
          <Button variant="ghost" onClick={() => onMarcarLeida(id)}>
            Marcar como leída
          </Button>
        </div>
      )}
    </Card>
  );
}
