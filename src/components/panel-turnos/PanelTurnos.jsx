import Card from '../card/Card';
import Icon from '../icon/Icon';
import SearchInput from '../form/SearchInput';
import Pill from '../pill/Pill';
import Paginacion from '../paginacion/Paginacion';
import usePaginacion from '../../hooks/usePaginacion';
import Input from '../form/Input';
import { formatearCostoTurno } from '../../utils/formato';
import './PanelTurnos.css';

const FILTROS_ESTADO = ['Todos', 'Pendiente', 'Confirmado', 'Realizado', 'Cancelado'];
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
              <th scope="col">Costo</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>

          <tbody>
            {cargando && (
              <tr>
                <td colSpan="6" className="historial-turnos__empty">
                  Cargando historial...
                </td>
              </tr>
            )}

            {!cargando && turnos.length === 0 && (
              <tr>
                <td colSpan="6" className="historial-turnos__empty">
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

                  <td>{formatearCostoTurno(turno.costo) || '—'}</td>

                  <td>
                    <EstadoTurnoPill estado={turno.estado} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!cargando && (
        <Paginacion
          paginaActual={paginaActual}
          totalPaginas={totalPaginas}
          onAnterior={irPaginaAnterior}
          onSiguiente={irPaginaSiguiente}
        />
      )}
    </Card>
  );
}

function EstadoTurnoPill({ estado }) {
  const variantByEstado = {
    Pendiente: 'warning',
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