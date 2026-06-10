import Modal from '../modals/modal/Modal';
import Button from '../button/Button';
import Icon from '../icon/Icon';

import { formatearCosto, formatearFechaHora } from '../../utils/formato';

import './DialogoSeleccionTurno.css';

function FilaTurno({ item, etiqueta }) {
  return (
    <div className="dialogo-turno__fila">
      <div className="dialogo-turno__fila-info">
        <b>{item.medicoNombre}</b>
        <span>
          {item.servicio?.nombre} · {formatearFechaHora(item.fechaHora)} · {item.sede?.nombre}
        </span>
      </div>
      {etiqueta && <span className="dialogo-turno__tag">{etiqueta}</span>}
      <span className="dialogo-turno__costo">{formatearCosto(item.costoFinal) || '$0'}</span>
    </div>
  );
}

export default function DialogoSeleccionTurno({
  turno,
  itemsCarrito = [],
  confirmando,
  onCerrar,
  onGuardar,
  onConfirmarSolo,
  onConfirmarTodos,
}) {
  const hayCarrito = itemsCarrito.length > 0;
  const totalTodos = itemsCarrito.length + 1;
  const totalCosto =
    (turno?.costoFinal || 0) + itemsCarrito.reduce((acc, i) => acc + (i.costoFinal || 0), 0);

  return (
    <Modal
      open={!!turno}
      onClose={onCerrar}
      title="Confirmar turnos"
      width={560}
      footer={
        <div className="dialogo-turno__acciones">
          <Button variant="secondary" onClick={onGuardar} disabled={confirmando}>
            Agregar y seguir buscando
          </Button>
          {hayCarrito && (
            <Button variant="secondary" onClick={onConfirmarSolo} disabled={confirmando}>
              Reservar solo este turno
            </Button>
          )}
          <Button
            variant="primary"
            iconLeft="checkCircle"
            onClick={hayCarrito ? onConfirmarTodos : onConfirmarSolo}
            disabled={confirmando}
          >
            {confirmando ? 'Confirmando...' : 'Finalizar selección'}
          </Button>
        </div>
      }
    >
      {turno && (
        <div className="dialogo-turno">
          <div className="dialogo-turno__grupo">
            <span className="dialogo-turno__titulo">Turno seleccionado</span>
            <FilaTurno item={turno} etiqueta="Nuevo" />
          </div>

          {hayCarrito && (
            <div className="dialogo-turno__grupo">
              <span className="dialogo-turno__titulo">
                Ya en tu carrito ({itemsCarrito.length})
              </span>
              {itemsCarrito.map((item) => (
                <FilaTurno key={item.claveSlot} item={item} />
              ))}
            </div>
          )}

          <div className="dialogo-turno__total">
            <span>
              <Icon name="dollar" size={16} />
              Total {hayCarrito ? `(${totalTodos} turnos)` : ''}
            </span>
            <strong>{formatearCosto(totalCosto) || '$0'}</strong>
          </div>

          <div className="dialogo-turno__aclaracion">
            Podés agregar este turno y seguir buscando, o finalizar para confirmar todos los turnos seleccionados en el carrito.
          </div>
        </div>
      )}
    </Modal>
  );
}
