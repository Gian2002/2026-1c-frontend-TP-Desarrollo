import { useNavigate } from 'react-router-dom';

import Card from '../card/Card';
import Button from '../button/Button';
import Pill from '../pill/Pill';
import Avatar from '../avatar/Avatar';
import Icon from '../icon/Icon';

import { getTextoFechaTurno } from '../../utils/fechasTurnos';
import { formatearCostoTurno } from '../../utils/formato';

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

        <div className="home-next__empty">
          <span className="home-next__empty-icon">
            <Icon name="calendarCheck" size={30} />
          </span>
          <h4 className="home-next__empty-title">No tenés turnos agendados</h4>
          <p className="home-next__empty-text">
            Cuando reserves un turno vas a verlo acá, con el profesional, la fecha y tu cobertura.
          </p>
          <Button variant="primary" iconLeft="search" onClick={() => navigate('/paciente/buscar')}>
            Buscar nuevo turno
          </Button>
        </div>
      </Card>
    );
  }

  const variantEstado = ESTADO_VARIANT[turno.estado] || 'neutral';
  const costo = formatearCostoTurno(turno.costo);

  return (
    <Card className="home-next">
      <div className="home-next__top">
        <div className="home-sec-title">Próximo turno</div>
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
        <dd>
          <Pill variant={variantEstado} icon="checkCircle">
            {turno.estado}
          </Pill>
        </dd>
        <dt>Cobertura:</dt>
        <dd className={turno.coberturaCubierta ? 'ok' : ''}>{turno.coberturaLabel}</dd>
        <dt>Costo estimado:</dt>
        <dd>{costo}</dd>
      </dl>

      <div className="home-actions">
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


