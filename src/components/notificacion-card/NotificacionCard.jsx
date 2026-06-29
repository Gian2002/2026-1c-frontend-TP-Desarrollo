import Card from '../card/Card';
import Icon from '../icon/Icon';
import Button from '../button/Button';

import './NotificacionCard.css';

export default function NotificacionCard({ notificacion, onMarcarLeida, onVerDetalle }) {
  const { id, mensaje, leida, fecha, turnoId } = notificacion;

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

      <div className="notificacion-card__actions">
        {turnoId && onVerDetalle && (
          <button
            type="button"
            className="notificacion-card__detalle"
            onClick={() => onVerDetalle(turnoId)}
          >
            Ver turno
          </button>
        )}

        {!leida && (
          <Button variant="ghost" onClick={() => onMarcarLeida(id)}>
            Marcar como leída
          </Button>
        )}
      </div>
    </Card>
  );
}
