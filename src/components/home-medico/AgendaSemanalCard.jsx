import { useMemo } from 'react';
import { MapPin, Monitor } from 'lucide-react';

import './AgendaSemanalCard.css';

import Card from '../card/Card';

function agruparPorDia(agenda) {
  const grupos = [];
  let grupoActual = null;

  agenda.forEach((row) => {
    if (!grupoActual || grupoActual.dia !== row.diaSemana) {
      grupoActual = { dia: row.diaSemana, filas: [] };
      grupos.push(grupoActual);
    }
    grupoActual.filas.push(row);
  });

  return grupos;
}

export default function AgendaSemanalCard({ agenda }) {
  const grupos = useMemo(() => agruparPorDia(agenda), [agenda]);

  return (
    <Card className="home-medico__semanal">
      <h2 className="sm-h2" id="agenda-semanal-titulo">Agenda semanal</h2>

      {grupos.length === 0 ? (
        <p className="home-medico__semanal-empty">No tenés disponibilidades cargadas.</p>
      ) : (
        <div className="home-medico__tabla-wrap">
          <table className="home-medico__tabla" aria-labelledby="agenda-semanal-titulo">
            <thead>
              <tr>
                <th scope="col">Día</th>
                <th scope="col">Horario</th>
                <th scope="col">Sede</th>
                <th scope="col">Servicio</th>
              </tr>
            </thead>
            <tbody>
              {grupos.map((grupo) =>
                grupo.filas.map((row, i) => (
                  <tr
                    key={`${grupo.dia}-${row.horario}`}
                    className={i === 0 ? 'home-medico__tr-nuevo-dia' : ''}
                  >
                    {i === 0 && (
                      <td
                        className="home-medico__td-dia"
                        rowSpan={grupo.filas.length}
                      >
                        {row.dia}
                      </td>
                    )}
                    <td>{row.horario}</td>
                    <td>
                      <span className="home-medico__td-sede">
                        {row.sede === 'Teleconsulta'
                          ? <Monitor size={18} aria-hidden="true" />
                          : <MapPin size={18} aria-hidden="true" />}
                        {row.sede}
                      </span>
                    </td>
                    <td>{row.servicio}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}