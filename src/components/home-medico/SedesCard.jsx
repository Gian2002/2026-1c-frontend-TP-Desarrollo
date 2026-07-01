import { MapPin, Video } from 'lucide-react';

import './SedesCard.css';

import Card from '../card/Card';

export default function SedesCard({ sedes }) {
  return (
    <Card className="home-medico__sedes">
      <h3 className="sm-h3">Sedes de atención</h3>
      {(!sedes || sedes.length === 0) ? (
        <p className="home-medico__sedes-empty">No tenés sedes de atención cargadas.</p>
      ) : (
        <ul className="home-medico__sedes-list">
          {sedes.map((sede, i) => (
            <li key={i} className="home-medico__sede-row">
              <span className="home-medico__sede-icon">
                {sede.virtual ? <Video size={18} /> : <MapPin size={22} />}
              </span>
              <div className="home-medico__sede-info">
                <p className="home-medico__sede-nombre">{sede.nombre}</p>
                <p className="sm-caption sm-muted">{sede.direccion}</p>
              </div>
              <span className="home-medico__sede-dias">{sede.dias}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}