import Card from '../card/Card';
import Icon from '../icon/Icon';
import Button from '../button/Button';

import './NotificacionCard.css';

export default function NotificacionCard({ notificacion, onMarcarLeida }) {
  const { id, mensaje, leida, fecha } = notificacion;

  return (
    <Card className={`notificacion-card ${!leida ? 'notificacion-card--nueva' : ''}`}>
      <div className="notificacion-card__icon">
        <Icon name="bell" size={24} />
      </div>
      
      <div className="notificacion-card__content">
        <div className="notificacion-card__header">
          <strong className="notificacion-card__mensaje">{mensaje}</strong>
          <span className="notificacion-card__fecha">{fecha}</span>
        </div>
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
