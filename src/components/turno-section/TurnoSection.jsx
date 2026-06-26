import Card from '../card/Card';
import Icon from '../icon/Icon';
import TurnoCard from '../turno-card/TurnoCard';

import './TurnoSection.css';

export default function TurnosSection({
  title,
  subtitle,
  turnos = [],
  emptyText = 'No hay turnos para mostrar.',
  variant = 'medico',
  onReprogramarTurno,
  onMarcarRealizado,
  onConfirmarTurno,
  onCancelarTurno,
  onFeedback,
}) {
  return (
    <section className="turnos-section">
      <div className="turnos-section__head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      {turnos.length > 0 ? (
        <div className="turnos-section__list">
          {turnos.map((turno) => (
            <TurnoCard
              key={turno.id}
              turno={turno}
              variant={variant}
              onReprogramarTurno={onReprogramarTurno}
              onMarcarRealizado={onMarcarRealizado}
              onConfirmarTurno={onConfirmarTurno}
              onCancelarTurno={onCancelarTurno}
              onFeedback={onFeedback}
            />
          ))}
        </div>
      ) : (
        <Card className="turnos-empty">
          <Icon name="calendar" size={22} />
          <p>{emptyText}</p>
        </Card>
      )}
    </section>
  );
}
