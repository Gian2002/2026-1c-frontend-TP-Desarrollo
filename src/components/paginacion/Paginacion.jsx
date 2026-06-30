import Icon from '../icon/Icon';

import './Paginacion.css';

// Control de paginación único para toda la app (Mis Turnos, Notificaciones, Mi Perfil).
// Botones redondos con chevron + "Página X de Y" centrado.
export default function Paginacion({
  paginaActual,
  totalPaginas,
  onAnterior,
  onSiguiente,
}) {
  if (!totalPaginas || totalPaginas <= 1) return null;

  return (
    <nav className="paginacion" aria-label="Paginación">
      <button
        type="button"
        className="paginacion__btn"
        onClick={onAnterior}
        disabled={paginaActual <= 1}
        aria-label="Página anterior"
        title="Página anterior"
      >
        <Icon name="chevronLeft" size={18} />
      </button>

      <span className="paginacion__info" aria-live="polite">
        Página {paginaActual} de {totalPaginas}
      </span>

      <button
        type="button"
        className="paginacion__btn"
        onClick={onSiguiente}
        disabled={paginaActual >= totalPaginas}
        aria-label="Página siguiente"
        title="Página siguiente"
      >
        <Icon name="chevronRight" size={18} />
      </button>
    </nav>
  );
}
