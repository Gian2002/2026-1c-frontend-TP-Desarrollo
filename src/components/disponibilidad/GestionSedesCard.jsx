import { MapPin, Trash2, Building2 } from 'lucide-react';

import Card from '../card/Card';
import Button from '../button/Button';

import './GestionSedesCard.css';

export default function GestionSedesCard({
  sedes,
  sedesEnUso,
  onAgregar,
  onEliminar,
}) {
  return (
    <Card className="tabla-sedes">
      <div className="tabla-sedes__header">
        <div className="tabla-sedes__titulo-grupo">
          <span className="tabla-sedes__titulo-icon"><Building2 size={18} aria-hidden="true" /></span>
          <h2 className="sm-h2" id="gestion-sedes-titulo">Sedes donde atendés</h2>
        </div>
        <Button variant="secondary" iconLeft="plus" onClick={onAgregar}>
          Agregar sede
        </Button>
      </div>

      {sedes.length === 0 ? (
        <div className="tabla-sedes__vacio">
          <MapPin size={22} aria-hidden="true" />
          <p>No tenés sedes asociadas. Agregá una para poder abrir disponibilidades.</p>
        </div>
      ) : (
        <div className="tabla-sedes__wrap">
          <table className="tabla-sedes__tabla" aria-labelledby="gestion-sedes-titulo">
            <thead>
              <tr>
                <th scope="col">Sede</th>
                <th scope="col">Dirección</th>
                <th scope="col">Acción</th>
              </tr>
            </thead>
            <tbody>
              {sedes.map((sede) => {
                const enUso = sedesEnUso.has(String(sede.id));
                return (
                  <tr key={sede.id}>
                    <td>
                      <span className="tabla-sedes__nombre">
                        <MapPin size={16} className="tabla-sedes__pin" aria-hidden="true" />
                        {sede.nombre}
                      </span>
                    </td>
                    <td>
                      <span className="tabla-sedes__direccion">{sede.direccion || '—'}</span>
                    </td>
                    <td>
                      <div className="tabla-sedes__acciones">
                        <button
                          type="button"
                          className="tabla-sedes__btn-del"
                          onClick={() => onEliminar(sede)}
                          disabled={enUso}
                          title={enUso
                            ? 'No podés eliminar una sede con disponibilidades activas. Quitá primero esas disponibilidades.'
                            : undefined}
                          aria-label={`Eliminar sede ${sede.nombre}`}
                        >
                          <Trash2 size={20} aria-hidden="true" /> Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
