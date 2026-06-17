import { useNavigate } from 'react-router-dom';

import Card from '../card/Card';
import Button from '../button/Button';
import Pill from '../pill/Pill';
import Avatar from '../avatar/Avatar';
import Icon from '../icon/Icon';

import { getTextoFechaTurno } from '../../utils/fechasTurnos';
import { formatearCosto } from '../../utils/formato';

import './ProximoTurnoCard.css';

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente: 'warning',
  Cancelado: 'danger',
  Realizado: 'neutral',
};

export default function ProximoTurnoCard({ turno, onChangeTurno, onCancelTurno }) {
  const navigate = useNavigate();

  if (!turno) {
    return (
      <Card className="home-next home-next--empty">
        <div className="home-sec-title">Próximo turno</div>
        <p className="home-next__empty-text">No tenés próximos turnos agendados.</p>
        <Button variant="primary" iconLeft="search" onClick={() => navigate('/paciente/buscar')}>
          Buscar nuevo turno
        </Button>
      </Card>
    );
  }

  const variantEstado = ESTADO_VARIANT[turno.estado] || 'neutral';
  const costo = formatearCosto(turno.costo);

  return (
    <Card className="home-next">
      <div className="home-next__top">
        <div className="home-sec-title">Próximo turno</div>
        <Pill variant={variantEstado} icon="checkCircle">
          {turno.estado}
        </Pill>
      </div>

      <div className="home-doc">
        <Avatar name={turno.medico.nombre} size={64} />
        <div>
          <h4>{turno.medico.nombre}</h4>
          <div className="home-doc__spec">{turno.especialidad}</div>
          <div className="home-doc__meta">
            <span>
              <span className="ic">
                <Icon name="calendarCheck" size={15} />
              </span>
              {getTextoFechaTurno(turno)}, {turno.hora}
            </span>
            <span>
              <Icon name="mapPin" size={15} />
              {turno.sede}
            </span>
          </div>
        </div>
      </div>

      <dl className="home-kv">
        <dt>Estado:</dt>
        <dd className="ok">{turno.estado}</dd>
        <dt>Cobertura:</dt>
        <dd className="ok">{turno.coberturaLabel}</dd>
        <dt>Costo estimado:</dt>
        <dd>{costo}</dd>
      </dl>

      <div className="home-actions">
        <Button variant="primary" onClick={() => navigate('/paciente/turnos')}>
          Ver detalle
        </Button>
        <Button
          variant="secondary"
          iconLeft="calendarCheck"
          onClick={onChangeTurno}
        >
          Cambiar turno
        </Button>
        <Button variant="danger" iconLeft="xCircle" onClick={onCancelTurno}>
          Cancelar turno
        </Button>
      </div>
    </Card>
  );
}


