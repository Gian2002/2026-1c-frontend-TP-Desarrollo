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
          <span className="tabla-disp__titulo-icon"><MapPin size={20} aria-hidden="true" /></span>
          <h2 className="sm-h2" id="disp-medica-titulo">Disponibilidad médica</h2>
          <div className="tabla-disp__tabs" role="group" aria-label="Filtrar disponibilidad por modalidad">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tabla-disp__tab${tabActivo === tab ? ' tabla-disp__tab--activo' : ''}`}
                aria-pressed={tabActivo === tab}
                onClick={() => onCambiarTab(tab)}
              >
                {tab === 'Presencial' && <User size={16} aria-hidden="true" />}
                {tab === 'Virtual'    && <Monitor size={16} aria-hidden="true" />}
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
        <table className="tabla-disp__tabla" aria-labelledby="disp-medica-titulo">
          <thead>
            <tr>
              <th scope="col">Día</th>
              <th scope="col">Horario</th>
              <th scope="col">Sede</th>
              <th scope="col">Modalidad</th>
              <th scope="col">Servicio asociado</th>
              <th scope="col">Acciones</th>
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
                      ? <Monitor size={20} aria-hidden="true" />
                      : <MapPin size={20} aria-hidden="true" />}
                    {row.sede}
                  </span>
                </td>
                <td>
                  {row.modalidad === 'Virtual'
                    ? <span className="tabla-disp__mod tabla-disp__mod--virtual">
                        <Monitor size={20} aria-hidden="true" /> Virtual
                      </span>
                    : <span className="tabla-disp__mod tabla-disp__mod--presencial">
                        <User size={20} aria-hidden="true" /> Presencial
                      </span>
                  }
                </td>
                <td>{row.servicio}</td>
                <td>
                  <div className="tabla-disp__acciones">
                    <button
                      type="button"
                      className="tabla-disp__btn-edit"
                      onClick={() => onEditar(row)}
                      aria-label={`Editar disponibilidad del ${row.dia}`}
                    >
                      <Pencil size={20} aria-hidden="true" /> Editar
                    </button>
                    <button
                      type="button"
                      className="tabla-disp__btn-del"
                      onClick={() => onEliminar(row.id)}
                      aria-label={`Eliminar disponibilidad del ${row.dia}`}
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

      <p className="tabla-disp__nota sm-caption sm-muted">
        <Info size={14} /> Los cambios impactan solo en nuevos turnos.
      </p>
    </Card>
  );
}