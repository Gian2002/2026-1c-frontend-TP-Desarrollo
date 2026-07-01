import Card from '../card/Card';
import Icon from '../icon/Icon';
import { formatearFechaNacimiento } from '../../utils/formato';
import './PacienteCard.css';

export default function PacienteCard({
  nombre,
  dni,
  fechaNacimiento,
  edad,
  plan,
  obraSocial,
}) {
  return (
    <Card className="paciente-card">
      <div className="paciente-card__identity">
        <div className="paciente-card__icon">
          <Icon name="user" size={22} />
        </div>

        <h3 className="paciente-card__nombre">{nombre}</h3>
      </div>

      <div className="paciente-card__datos paciente-card__datos--center">
        <DatoPaciente icon="fileText" label="DNI" value={dni} />
        <DatoPaciente icon="calendar" label="Fecha de nacimiento" value={formatearFechaNacimiento(fechaNacimiento)} />
        <DatoPaciente icon="calendar" label="Edad" value={`${edad} años`} />
      </div>

      <div className="paciente-card__datos paciente-card__datos--right">
        <DatoPaciente icon="shield" label="Obra social" value={obraSocial} />
        <DatoPaciente icon="tag" label="Plan" value={plan} />
      </div>
    </Card>
  );
}

function DatoPaciente({ icon, label, value }) {
  return (
    <div className="paciente-card__dato">
      <Icon name={icon} size={15} />
      <span>
        <b>{label}:</b> {value}
      </span>
    </div>
  );
}