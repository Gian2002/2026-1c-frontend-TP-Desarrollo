import { MoveRight, User } from 'lucide-react';

import './ProximosTurnosMedicoCard.css';

import Card from '../card/Card';
import Pill from '../pill/Pill';

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente:  'warning',
  Cancelado:  'danger',
  Realizado:  'neutral',
};

export default function ProximosTurnosMedicoCard({ turnosHoy, onVerAgenda }) {
  return (
    <Card className="home-medico__agenda">
      <header className="home-medico__agenda-header">
        <h2 className="sm-h2">Próximos turnos del día</h2>
        <button className="home-medico__ver-todos" onClick={onVerAgenda}>
          Ver agenda completa <MoveRight size={14} />
        </button>
      </header>

      {turnosHoy.length === 0 ? (
        <p className="sm-muted">No tenés turnos programados para hoy.</p>
      ) : (
        <ul className="home-medico__turnos-list">
          {turnosHoy.map((turno) => (
            <li key={turno.id} className="home-medico__turno-item">
              <div className="home-medico__turno-left">
                <div className="home-medico__turno-hora">
                  <span>{turno.hora}</span>
                </div>
                <div className="home-medico__turno-avatar">
                  <User size={18} />
                </div>
                <p className="home-medico__turno-datos">
                  <span className="home-medico__turno-nombre">{turno.paciente.nombre}</span>
                  <span className="home-medico__turno-practica">{turno.practica}</span>
                </p>
              </div>
              <Pill variant={ESTADO_VARIANT[turno.estado] || 'neutral'}>
                {turno.estado}
              </Pill>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}