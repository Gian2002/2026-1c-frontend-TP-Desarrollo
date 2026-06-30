import { Mail, ShieldCheck } from 'lucide-react';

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
          <div className="home-medico__perfil-meta">
            <span><ShieldCheck size={17} /> {medico.matricula}</span>
            <span><Mail size={15} /> {medico.email}</span>
          </div>
          <Pill variant="success">Disponible esta semana</Pill>
        </div>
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