import { MapPin, Monitor, User, Pencil, Trash2, Info } from 'lucide-react';

import Card from '../card/Card';
import Button from '../button/Button';

import './DisponibilidadMedicaCard.css';

const TABS = ['Todos', 'Presencial', 'Virtual'];

export default function TablaDisponibilidad({
  disponibilidad,
  tabActivo,
  onCambiarTab,
  onAgregar,
  onEditar,
  onEliminar,
}) {
  return (
    <Card className="tabla-disp">
      <div className="tabla-disp__header">
        <div className="tabla-disp__titulo-grupo">
          <span className="tabla-disp__titulo-icon"><MapPin size={20} /></span>
          <h2 className="sm-h2">Disponibilidad médica</h2>
          <div className="tabla-disp__tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`tabla-disp__tab${tabActivo === tab ? ' tabla-disp__tab--activo' : ''}`}
                onClick={() => onCambiarTab(tab)}
              >
                {tab === 'Presencial' && <User size={16} />}
                {tab === 'Virtual'    && <Monitor size={16} />}
                {tab}
              </button>
            ))}
          </div>
        </div>
        <Button variant="secondary" iconLeft="plus" onClick={onAgregar}>
          Agregar disponibilidad
        </Button>
      </div>

      <div className="tabla-disp__wrap">
        <table className="tabla-disp__tabla">
          <thead>
            <tr>
              <th>Día</th>
              <th>Horario</th>
              <th>Sede</th>
              <th>Modalidad</th>
              <th>Servicio asociado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {disponibilidad.map((row) => (
              <tr key={row.id}>
                <td className="tabla-disp__td-dia">{row.dia}</td>
                <td>{row.horario}</td>
                <td>
                  <span className="tabla-disp__sede">
                    {row.modalidad === 'Virtual'
                      ? <Monitor size={20} />
                      : <MapPin size={20} />}
                    {row.sede}
                  </span>
                </td>
                <td>
                  {row.modalidad === 'Virtual'
                    ? <span className="tabla-disp__mod tabla-disp__mod--virtual">
                        <Monitor size={20} /> Virtual
                      </span>
                    : <span className="tabla-disp__mod tabla-disp__mod--presencial">
                        <User size={20} /> Presencial
                      </span>
                  }
                </td>
                <td>{row.servicio}</td>
                <td>
                  <div className="tabla-disp__acciones">
                    <button className="tabla-disp__btn-edit" onClick={() => onEditar(row)}>
                      <Pencil size={20} /> Editar
                    </button>
                    <button className="tabla-disp__btn-del" onClick={() => onEliminar(row.id)}>
                      <Trash2 size={20} /> Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="tabla-disp__nota sm-caption sm-muted">
        <Info size={14} /> Los cambios impactan solo en nuevos turnos.
      </p>
    </Card>
  );
}