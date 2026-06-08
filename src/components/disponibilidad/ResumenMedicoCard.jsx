import Card from '../card/Card';
import Pill from '../pill/Pill';

import './ResumenMedicoCard.css';

function iniciales(nombre) {
  return nombre
    .replace(/^(Dra?\.?|Dr\.?)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');
}

export default function ResumenMedicoCard({ medico }) {  // ← saca stats de los props
  return (
    <Card className="resumen-medico">
      <div className="resumen-medico__perfil">
        <div className="resumen-medico__avatar">{iniciales(medico.nombre)}</div>
        <div className="resumen-medico__info">
          <p className="resumen-medico__nombre">{medico.nombre}</p>
          <p className="resumen-medico__esp sm-muted">
            {medico.especialidades.join(' · ')}
          </p>
          <Pill variant="success">Perfil activo</Pill>
        </div>
      </div>
    </Card>
  );
}