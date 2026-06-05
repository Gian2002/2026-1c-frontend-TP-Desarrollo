import Icon from '../icon/Icon';

import { formatearFechaHora } from '../../utils/formato';

import './ResumenReserva.css';

// Lista de resultado por turno tras una confirmación (éxito / error), reutilizable
// por el carrito y por el diálogo de selección.
export default function ResumenReserva({ detalle = [] }) {
  const exitosos = detalle.filter((d) => d.ok).length;
  const fallidos = detalle.length - exitosos;

  return (
    <>
      <p className="resumen-reserva__head">
        {exitosos > 0 &&
          `${exitosos} turno${exitosos !== 1 ? 's' : ''} reservado${exitosos !== 1 ? 's' : ''}.`}
        {fallidos > 0 && ` ${fallidos} no se ${fallidos !== 1 ? 'pudieron' : 'pudo'} reservar.`}
      </p>
      <ul className="resumen-reserva__lista">
        {detalle.map((d) => (
          <li key={d.item.claveSlot} className={d.ok ? 'is-ok' : 'is-error'}>
            <Icon name={d.ok ? 'checkCircle' : 'xCircle'} size={16} />
            <div>
              <b>
                {d.item.medicoNombre} · {formatearFechaHora(d.item.fechaHora)}
              </b>
              <span>{d.mensaje}</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
