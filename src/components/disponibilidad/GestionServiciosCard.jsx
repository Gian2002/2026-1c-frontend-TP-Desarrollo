import { Activity, Clock, Trash2, Clipboard } from 'lucide-react';

import Card from '../card/Card';
import Pill from '../pill/Pill';
import Button from '../button/Button';
import Icon from '../icon/Icon';

import './GestionServiciosCard.css';

const TABS = ['Todos', 'Especialidades', 'Prácticas'];

const CATEGORIA_VARIANT = {
  Especialidad: 'info',
  Práctica:     'warning',
};

export default function TablaServicios({
  servicios,
  tabActivo,
  onCambiarTab,
  onAgregar,
  onEliminar,
}) {
  return (
    <Card className="tabla-serv">
      <div className="tabla-serv__header">
        <div className="tabla-serv__titulo-grupo">
          <span className="tabla-serv__titulo-icon"><Activity size={18} aria-hidden="true" /></span>
          <h2 className="sm-h2" id="gestion-serv-titulo">Gestión de servicios</h2>
          <div className="tabla-serv__tabs" role="group" aria-label="Filtrar servicios por tipo">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tabla-serv__tab${tabActivo === tab ? ' tabla-serv__tab--activo' : ''}`}
                aria-pressed={tabActivo === tab}
                onClick={() => onCambiarTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <Button variant="secondary" iconLeft="plus" onClick={onAgregar}>
          Agregar servicio
        </Button>
      </div>

      {servicios.length === 0 ? (
        <div className="tabla-serv__vacio">
          <Clipboard size={22} aria-hidden="true" />
          <p>No tenés servicios agregados.</p>
        </div>
      ) : (
        <div className="tabla-serv__wrap">
          <table className="tabla-serv__tabla" aria-labelledby="gestion-serv-titulo">
            <thead>
              <tr>
                <th scope="col">Servicio</th>
                <th scope="col">Categoría</th>
                <th scope="col">Duración estimada</th>
                <th scope="col">Acción</th>
              </tr>
            </thead>
            <tbody>
              {servicios.map((serv) => (
                <tr key={serv.id}>
                  <td>
                    <span className="tabla-serv__nombre">
                      {serv.nombre}
                    </span>
                  </td>
                  <td>
                    <Pill variant={CATEGORIA_VARIANT[serv.categoria] || 'neutral'}>
                      {serv.categoria}
                    </Pill>
                  </td>
                  <td>
                    <span className="tabla-serv__duracion">
                      <Clock size={16} className="tabla-serv__reloj" aria-hidden="true" />
                      {serv.duracion != null ? `${serv.duracion} min` : '—'}
                    </span>
                  </td>
                  <td>
                    <div className="tabla-serv__acciones">
                      <button
                        type="button"
                        className="tabla-serv__btn-del"
                        onClick={() => onEliminar(serv)}
                        aria-label={`Eliminar servicio ${serv.nombre}`}
                      >
                        <Trash2 size={20} aria-hidden="true" /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}