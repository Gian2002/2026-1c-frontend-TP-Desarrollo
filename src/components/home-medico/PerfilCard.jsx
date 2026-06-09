import { Mail, Phone, Clock, ShieldCheck, Star, Monitor } from 'lucide-react';

import './PerfilCard.css';

import Card from '../card/Card';
import Pill from '../pill/Pill';
import Button from '../button/Button';

function iniciales(nombre) {
  return nombre
    .replace(/^(Dra?\.?|Dr\.?)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');
}

export default function PerfilCard({ medico, onGestionarDisponibilidad }) {
  return (
    <Card className="home-medico__perfil">
      <div className="home-medico__perfil-head">
        <div className="home-medico__avatar">{iniciales(medico.nombre)}</div>
        <div className="home-medico__perfil-id">
          <h2 className="sm-h2">{medico.nombre}</h2>
          <p className="home-medico__perfil-esp sm-muted">
            {medico.especialidades.join(' · ')}
          </p>
          <div className="home-medico__perfil-meta">
            <span><ShieldCheck size={15} /> {medico.matricula}</span>
            <span><Star size={15} /> {medico.experiencia}</span>
            <span><Monitor size={15} /> {medico.modalidad}</span>
          </div>
          <div className="home-medico__perfil-badge">
            <Pill variant="success">Disponible esta semana</Pill>
          </div>
        </div>
      </div>

      <div className="home-medico__perfil-datos">
        <p><Mail size={15} /> {medico.email}</p>
        <p><Phone size={15} /> {medico.telefono}</p>
        <p><Clock size={15} /> Duración promedio del turno: {medico.duracionTurno}</p>
      </div>

      <Button
        variant="primary"
        iconLeft="settings"
        onClick={onGestionarDisponibilidad}
      >
        Gestionar disponibilidades y servicios
      </Button>
    </Card>
  );
}