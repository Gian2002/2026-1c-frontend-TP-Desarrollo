import { useState } from 'react';

import Modal from '../modal/Modal';
import Button from '../../button/Button';
import Icon from '../../icon/Icon';
import ResumenReserva from '../../busqueda/ResumenReserva';

import { useCarrito } from '../../../contexts/CarritoContext';
import { formatearCosto, formatearFechaHora } from '../../../utils/formato';

import './CarritoModal.css';

// Modal de confirmación del carrito. Lista los turnos seleccionados, permite
// eliminarlos uno a uno y confirmarlos todos. Tras confirmar muestra el resumen.
export default function CarritoModal({ pacienteId }) {
  const { items, quitar, total, confirmar, revisionAbierta, cerrarRevision } = useCarrito();
  const [confirmando, setConfirmando] = useState(false);
  const [resumen, setResumen] = useState(null);

  const cerrar = () => {
    setResumen(null);
    cerrarRevision();
  };

  const handleConfirmar = () => {
    setConfirmando(true);
    confirmar(pacienteId).then((detalle) => {
      setConfirmando(false);
      setResumen(detalle);
    });
  };

  // Vista de resultado tras confirmar.
  if (resumen) {
    return (
      <Modal
        open={revisionAbierta}
        onClose={cerrar}
        title="Resultado de la reserva"
        width={560}
        footer={
          <Button variant="primary" onClick={cerrar}>
            Entendido
          </Button>
        }
      >
        <ResumenReserva detalle={resumen} />
      </Modal>
    );
  }

  const hayItems = items.length > 0;

  return (
    <Modal
      open={revisionAbierta}
      onClose={cerrarRevision}
      title="Confirmar turnos"
      width={560}
      footer={
        <div className="carrito-modal__acciones">
          <Button variant="secondary" onClick={cerrarRevision} disabled={confirmando}>
            Seguir buscando
          </Button>
          <Button
            variant="primary"
            iconLeft="checkCircle"
            onClick={handleConfirmar}
            disabled={confirmando || !hayItems || !pacienteId}
          >
            {confirmando ? 'Confirmando...' : 'Confirmar'}
          </Button>
        </div>
      }
    >
      {hayItems ? (
        <div className="carrito-modal">
          <div className="carrito-modal__lista">
            {items.map((item) => (
              <div key={item.claveSlot} className="carrito-modal__fila">
                <div className="carrito-modal__fila-info">
                  <b>{item.medicoNombre}</b>
                  <span>
                    {item.servicio?.nombre} · {formatearFechaHora(item.fechaHora)} ·{' '}
                    {item.sede?.nombre}
                  </span>
                </div>
                <span className="carrito-modal__costo">
                  {formatearCosto(item.costoFinal) || '$0'}
                </span>
                <button
                  type="button"
                  className="carrito-modal__quitar"
                  onClick={() => quitar(item.claveSlot)}
                  aria-label="Quitar turno"
                  disabled={confirmando}
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="carrito-modal__total">
            <span>
              <Icon name="dollar" size={16} />
              Total ({items.length} turno{items.length !== 1 ? 's' : ''})
            </span>
            <strong>{formatearCosto(total) || '$0'}</strong>
          </div>
        </div>
      ) : (
        <p className="carrito-modal__vacio">No tenés turnos en el carrito.</p>
      )}
    </Modal>
  );
}
