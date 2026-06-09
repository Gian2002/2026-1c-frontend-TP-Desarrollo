import Card from '../card/Card';
import Icon from '../icon/Icon';
import SearchInput from '../form/SearchInput';
import Pill from '../pill/Pill';
import usePaginacion from '../../hooks/usePaginacion';
import Input from '../form/Input';
import './PanelTurnos.css';

const FILTROS_ESTADO = ['Todos', 'Confirmado', 'Realizado', 'Cancelado'];
const TURNOS_POR_PAGINA = 7;

export default function PanelTurnos({
  titulo = 'Historial de turnos',
  descripcion = 'Buscá por profesional, fecha, servicio, sede o estado.',
  turnos = [],
  cargando = false,
  busqueda = '',
  onBusquedaChange,
  estado = 'Todos',
  onEstadoChange,
  fechaFiltro = '',
  onFechaFiltroChange,
}) {
    const {
        paginaActual,
        totalPaginas,
        itemsPaginados: turnosPaginados,
        irPaginaAnterior,
        irPaginaSiguiente,
    } = usePaginacion(turnos, TURNOS_POR_PAGINA, [busqueda, estado, fechaFiltro]);

    return (
        <Card className="historial-turnos">
        <div className="historial-turnos__head">
    <div>
        <h2>{titulo}</h2>
        <p>{descripcion}</p>
    </div>

    <SearchInput
        value={busqueda}
        onChange={(e) => onBusquedaChange?.(e.target.value)}
        placeholder="Buscar en historial..."
        className="historial-turnos__search"
        aria-label="Buscar en historial de turnos"
    />
    </div>

<div className="historial-turnos__filters-row">
  <div className="historial-turnos__filters" role="group" aria-label="Filtrar por estado">
    {FILTROS_ESTADO.map((filtro) => (
      <button
        key={filtro}
        type="button"
        className={estado === filtro ? 'is-active' : ''}
        aria-pressed={estado === filtro}
        onClick={() => onEstadoChange?.(filtro)}
      >
        {filtro}
      </button>
    ))}
  </div>

  <div className="historial-turnos__date-tools">
    <Input
      type="date"
      value={fechaFiltro}
      onChange={(e) => onFechaFiltroChange?.(e.target.value)}
      className="historial-turnos__date-filter"
      aria-label="Filtrar por fecha"
    />

    {fechaFiltro && (
      <button
        type="button"
        className="historial-turnos__clear-date"
        onClick={() => onFechaFiltroChange?.('')}
      >
        Limpiar fecha
      </button>
    )}
  </div>
</div>

      <div className="historial-turnos__table-wrap">
        <table className="historial-turnos__table">
          <caption className="sr-only">{titulo}. {descripcion}</caption>
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col">Profesional</th>
              <th scope="col">Servicio</th>
              <th scope="col">Sede / modalidad</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>

          <tbody>
            {cargando && (
              <tr>
                <td colSpan="5" className="historial-turnos__empty">
                  Cargando historial...
                </td>
              </tr>
            )}

            {!cargando && turnos.length === 0 && (
              <tr>
                <td colSpan="5" className="historial-turnos__empty">
                  No se encontraron turnos con esos filtros.
                </td>
              </tr>
            )}

            {!cargando &&
              turnosPaginados.map((turno) => (
                <tr key={turno.id}>
                  <td>
                    <span className="historial-turnos__date">
                      <Icon name="calendar" size={15} />
                      {turno.fecha}
                    </span>
                  </td>

                  <td>{turno.profesional}</td>
                  <td>{turno.servicio}</td>
                  <td>{turno.sede}</td>

                  <td>
                    <EstadoTurnoPill estado={turno.estado} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!cargando && turnos.length > TURNOS_POR_PAGINA && (
        <nav className="historial-turnos__pagination" aria-label="Paginación del historial">
          <span aria-live="polite">
            Página {paginaActual} de {totalPaginas}
          </span>

          <div className="historial-turnos__pagination-actions">
            <button
              type="button"
              className="historial-turnos__pagination-btn"
              onClick={irPaginaAnterior}
              disabled={paginaActual === 1}
              aria-label="Página anterior"
              title="Página anterior"
            >
              <Icon name="chevronLeft" size={18} />
            </button>

            <button
              type="button"
              className="historial-turnos__pagination-btn"
              onClick={irPaginaSiguiente}
              disabled={paginaActual === totalPaginas}
              aria-label="Página siguiente"
              title="Página siguiente"
            >
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </nav>
      )}
    </Card>
  );
}

function EstadoTurnoPill({ estado }) {
  const variantByEstado = {
    Confirmado: 'info',
    Realizado: 'success',
    Cancelado: 'danger',
  };

  return (
    <Pill variant={variantByEstado[estado] || 'neutral'}>
      {estado}
    </Pill>
  );
}