import { useState } from 'react';

import Button from '../button/Button';
import Icon from '../icon/Icon';
import Modal from '../modals/modal/Modal';
import ResumenReserva from './ResumenReserva';

import { formatearCosto, formatearFechaHora } from '../../utils/formato';

import './BarraCarrito.css';

export default function BarraCarrito({ carrito, pacienteId, onConfirmado }) {
  const [expandido, setExpandido] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [resumen, setResumen] = useState(null);

  const handleConfirmar = () => {
    setConfirmando(true);
    carrito.confirmar(pacienteId).then((detalle) => {
      setConfirmando(false);
      setExpandido(false);
      setResumen(detalle);
      onConfirmado?.(detalle);
    });
  };

  return (
    <>
      {carrito.count > 0 && (
        <div className="barra-carrito">
          {expandido && (
            <div className="barra-carrito__lista">
              {carrito.items.map((item) => (
                <div key={item.claveSlot} className="barra-carrito__item">
                  <div className="barra-carrito__item-info">
                    <b>{item.medicoNombre}</b>
                    <span>
                      {item.servicio?.nombre} · {formatearFechaHora(item.fechaHora)}
                    </span>
                  </div>
                  <span className="barra-carrito__item-costo">
                    {formatearCosto(item.costoFinal) || '$0'}
                  </span>
                  <button
                    type="button"
                    className="barra-carrito__quitar"
                    onClick={() => carrito.quitar(item.claveSlot)}
                    aria-label="Quitar turno"
                  >
                    <Icon name="x" size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="barra-carrito__bar">
            <button
              type="button"
              className="barra-carrito__resumen"
              onClick={() => setExpandido((v) => !v)}
            >
              <span className="barra-carrito__icon">
                <Icon name="calendarCheck" size={18} />
                <span className="barra-carrito__count">{carrito.count}</span>
              </span>
              <span>
                {carrito.count} turno{carrito.count !== 1 ? 's' : ''} seleccionado
                {carrito.count !== 1 ? 's' : ''}
              </span>
              <strong className="barra-carrito__total">
                {formatearCosto(carrito.total) || '$0'}
              </strong>
              <Icon name={expandido ? 'chevronDown' : 'chevronRight'} size={16} />
            </button>

            <div className="barra-carrito__acciones">
              <Button variant="ghost" iconLeft="trash" onClick={carrito.vaciar} disabled={confirmando}>
                Vaciar
              </Button>
              <Button
                variant="primary"
                iconLeft="checkCircle"
                onClick={handleConfirmar}
                disabled={confirmando || !pacienteId}
              >
                {confirmando ? 'Confirmando...' : 'Confirmar todos'}
              </Button>
            </div>
          </div>
        </div>
      )}

      <Modal
        open={!!resumen}
        onClose={() => setResumen(null)}
        title="Resultado de la reserva"
        footer={
          <Button variant="primary" onClick={() => setResumen(null)}>
            Entendido
          </Button>
        }
      >
        <ResumenReserva detalle={resumen || []} />
      </Modal>
    </>
  );
}
