import { MapPin, Monitor } from 'lucide-react';

import './AgendaSemanalCard.css';

import Card from '../card/Card';

export default function AgendaSemanalCard({ agenda }) {
  return (
    <Card className="home-medico__semanal">
      <h2 className="sm-h2" id="agenda-semanal-titulo">Agenda semanal</h2>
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
            {agenda.map((row, i) => (
              <tr key={i}>
                <td className="home-medico__td-dia">{row.dia}</td>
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
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}