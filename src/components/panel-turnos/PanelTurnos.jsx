import Card from '../card/Card';
import Icon from '../icon/Icon';
import SearchInput from '../form/SearchInput';
import Pill from '../pill/Pill';
import './PanelTurnos.css';

const FILTROS_ESTADO = ['Todos', 'Confirmado', 'Realizado', 'Cancelado'];

export default function PanelTurnos({
  titulo = 'Historial de turnos',
  descripcion = 'Buscá por profesional, fecha, servicio, sede o estado.',
  turnos = [],
  cargando = false,
  busqueda = '',
  onBusquedaChange,
  estado = 'Todos',
  onEstadoChange,
}) {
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

      <div className="historial-turnos__filters">
        {FILTROS_ESTADO.map((filtro) => (
          <button
            key={filtro}
            type="button"
            className={estado === filtro ? 'is-active' : ''}
            onClick={() => onEstadoChange?.(filtro)}
          >
            {filtro}
          </button>
        ))}
      </div>

      <div className="historial-turnos__table-wrap">
        <table className="historial-turnos__table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Profesional</th>
              <th>Servicio</th>
              <th>Sede / modalidad</th>
              <th>Estado</th>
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
              turnos.map((turno) => (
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