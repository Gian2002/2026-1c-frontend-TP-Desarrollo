import { Activity, MapPin, Monitor, Pencil, Trash2, Clock } from 'lucide-react';

import Card from '../card/Card';
import Pill from '../pill/Pill';
import Button from '../button/Button';

import './GestionServiciosCard.css';

const ESTADO_VARIANT = {
  Activo:   'success',
  Inactivo: 'neutral',
};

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
  onEditar,
  onEliminar,
}) {
  return (
    <Card className="tabla-serv">
      <div className="tabla-serv__header">
        <div className="tabla-serv__titulo-grupo">
          <span className="tabla-serv__titulo-icon"><Activity size={18} /></span>
          <h2 className="sm-h2">Gestión de servicios</h2>
          <div className="tabla-serv__tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`tabla-serv__tab${tabActivo === tab ? ' tabla-serv__tab--activo' : ''}`}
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

      <div className="tabla-serv__wrap">
        <table className="tabla-serv__tabla">
          <thead>
            <tr>
              <th>Servicio</th>
              <th>Categoría</th>
              <th>Duración estimada</th>
              <th>Modalidad o sede</th>
              <th>Estado</th>
              <th>Acciones</th>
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
                    <Clock size={16} className="tabla-serv__reloj" />
                    {serv.duracion}
                  </span>
                </td>
                <td>
                  <div className="tabla-serv__sedes">
                    {serv.sedes.map((sede, i) => (
                      <span key={i} className="tabla-serv__sede">
                        {sede === 'Teleconsulta'
                          ? <Monitor size={20} />
                          : <MapPin size={20} />}
                        {sede}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <Pill variant={ESTADO_VARIANT[serv.estado] || 'neutral'}>{serv.estado}</Pill>
                </td>
                <td>
                  <div className="tabla-serv__acciones">
                    <button className="tabla-serv__btn-edit" onClick={() => onEditar(serv)}>
                      <Pencil size={14} /> Editar
                    </button>
                    <button className="tabla-serv__btn-del" onClick={() => onEliminar(serv.id)}>
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}