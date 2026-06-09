import { Link } from 'react-router-dom';

import Card from '../card/Card';
import Pill from '../pill/Pill';
import Icon from '../icon/Icon';

import './TablaProximosTurnos.css';

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente: 'warning',
  Cancelado: 'danger',
  Realizado: 'neutral',
};

const ESTADO_ICONO = {
  success: 'checkCircle',
  warning: 'clock',
  danger: 'xCircle',
  neutral: 'checkCircle',
};

function fechaCorta(fecha = '') {
  const [dia, mes] = fecha.split('/');
  return dia && mes ? `${dia}/${mes}` : fecha;
}

export default function TablaProximosTurnos({ turnos }) {
  return (
    <Card className="home-tcard">
      <div className="home-tcard__head">
        <div className="home-sec-title">Próximos turnos</div>
        <Link to="/paciente/turnos" className="home-link">
          Ver todos mis turnos <Icon name="arrowRight" size={14} />
        </Link>
      </div>

      <div className="home-tbl-wrap">
        <table className="home-tbl">
        <thead>
          <tr>
            <th>Fecha y hora</th>
            <th>Profesional</th>
            <th>Servicio</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {turnos.map((turno) => {
            const variant = ESTADO_VARIANT[turno.estado] || 'neutral';
            return (
              <tr key={turno.id}>
                <td>
                  <span className="home-date">
                    <span className="ic">
                      <Icon name="calendarCheck" size={16} />
                    </span>
                    {fechaCorta(turno.fecha)} - {turno.hora}
                  </span>
                </td>
                <td>{turno.medico.nombre}</td>
                <td>{turno.practica}</td>
                <td>
                  <Pill variant={variant} icon={ESTADO_ICONO[variant]}>
                    {turno.estado}
                  </Pill>
                </td>
                <td>
                  <Link to="/paciente/turnos" className="home-link">
                    Ver <Icon name="chevronRight" size={14} />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
        </table>
      </div>
    </Card>
  );
}
