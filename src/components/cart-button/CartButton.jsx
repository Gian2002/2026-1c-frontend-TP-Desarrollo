import Icon from '../icon/Icon';

// Botón del carrito de turnos en el navbar. Gris cuando está vacío; rojo + burbuja
// con la cantidad cuando hay turnos (mismo patrón visual que NotificationBell).
export default function CartButton({ count = 0, onClick, ariaLabel = 'Carrito de turnos' }) {
  const activo = count > 0;
  const label = activo
    ? `${ariaLabel}, ${count} turno${count !== 1 ? 's' : ''}`
    : `${ariaLabel}, vacío`;

  return (
    <button
      type="button"
      className={`cart${activo ? ' is-activo' : ''}`}
      onClick={onClick}
      aria-label={label}
      style={{ background: 'transparent', border: 0, padding: 0 }}
    >
      <Icon name="calendarCheck" size={22} />
      {activo && (
        <span className="ct" aria-hidden="true">
          {count}
        </span>
      )}
    </button>
  );
}
