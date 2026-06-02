import Card from '../card/Card';
import Icon from '../icon/Icon';
import './pacienteCard.css';

export default function PacienteCard({
  nombre,
  dni,
  edad,
  plan,
  obraSocial,
}) {
  return (
    <Card className="paciente-card">
      <div className="paciente-card__header">
        <div className="paciente-card__icon">
          <Icon name="user" size={22} />
        </div>

        <div>
          <h3 className="paciente-card__nombre">{nombre}</h3>
        </div>
      </div>

      <div className="paciente-card__grid">
        <DatoPaciente icon="fileText" label="DNI" value={dni} />
        <DatoPaciente icon="calendar" label="Edad" value={`${edad} años`} />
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