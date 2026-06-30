import Button from '../button/Button';
import Icon from '../icon/Icon';

import { useCarrito } from '../../contexts/CarritoContext';
import { formatearCosto } from '../../utils/formato';

import './BarraCarrito.css';

// Barra flotante con el resumen del carrito. La gestión (eliminar) y la
// confirmación viven en el modal: aquí solo se vacía o se abre el resumen.
export default function BarraCarrito() {
  const carrito = useCarrito();

  if (carrito.count === 0) return null;

  return (
    <div className="barra-carrito">
      <div className="barra-carrito__bar">
        <div className="barra-carrito__resumen">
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
        </div>

        <div className="barra-carrito__acciones">
          <Button variant="ghost" iconLeft="trash" onClick={carrito.vaciar}>
            Vaciar
          </Button>
          <Button variant="primary" onClick={carrito.abrirRevision}>
            Ver resumen
          </Button>
        </div>
      </div>
    </div>
  );
}
