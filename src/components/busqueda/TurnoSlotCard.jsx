import Card from '../card/Card';
import Avatar from '../avatar/Avatar';
import Pill from '../pill/Pill';
import Button from '../button/Button';
import Icon from '../icon/Icon';

import { presentacionCobertura, servicioDeSlot, itemDeSlot } from '../../utils/turnosDisponibles';
import { formatearCosto, formatearFechaHora } from '../../utils/formato';

import './TurnoSlotCard.css';

export default function TurnoSlotCard({ slot, enCarrito, onSeleccionar, onQuitar }) {
  const cobertura = presentacionCobertura(slot.nivelCobertura, slot.porcentajeCobertura);
  const servicio = servicioDeSlot(slot);
  const hayDescuento = typeof slot.costoBase === 'number' && slot.costoFinal < slot.costoBase;
  const item = itemDeSlot(slot);

  return (
    <Card rail={cobertura.rail} className="turno-slot-card">
      <Avatar name={slot.medicoNombre} size={56} />

      <div className="turno-slot-card__info">
        <h4>{slot.medicoNombre}</h4>
        <div className="turno-slot-card__servicio">{servicio.nombre}</div>
        <div className="turno-slot-card__fecha">
          <Icon name="calendarCheck" size={15} />
          {formatearFechaHora(slot.fechaHora)}
        </div>
        <div className="turno-slot-card__sede">
          <Icon name="mapPin" size={14} />
          {slot.sede?.nombre || 'Sede a confirmar'}
        </div>
      </div>

      <div className="turno-slot-card__vline" />

      <div className="turno-slot-card__right">
        <Pill variant={cobertura.variant} icon={cobertura.icono}>
          {cobertura.label}
        </Pill>
        <div className="turno-slot-card__costo">
          {formatearCosto(slot.costoFinal) || '$0'}
          {hayDescuento && (
            <s className="turno-slot-card__costo-base">{formatearCosto(slot.costoBase)}</s>
          )}
        </div>

        {enCarrito ? (
          <Button variant="secondary" iconLeft="trash" onClick={() => onQuitar(item.claveSlot)}>
            Quitar del carrito
          </Button>
        ) : (
          <Button variant="primary" iconLeft="plusCircle" onClick={() => onSeleccionar(item)}>
            Seleccionar
          </Button>
        )}
      </div>
    </Card>
  );
}
