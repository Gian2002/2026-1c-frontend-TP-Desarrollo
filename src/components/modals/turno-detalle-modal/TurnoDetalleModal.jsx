import { useEffect, useState } from 'react';

import Modal from '../modal/Modal';
import Button from '../../button/Button';
import Pill from '../../pill/Pill';
import Icon from '../../icon/Icon';

import { getTurnoPorId } from '../../../api/turnos';
import { mensajeDeError } from '../../../api/client';
import { adaptarTurno } from '../../../utils/adaptarTurno';
import { getTextoFechaTurno } from '../../../utils/fechasTurnos';
import { formatearCostoTurno } from '../../../utils/formato';

import './TurnoDetalleModal.css';

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente: 'warning',
  Cancelado: 'danger',
  Realizado: 'neutral',
};

// Modal de solo lectura con los datos reales de un turno (GET /turnos/:id).
// Se usa desde el "Próximo turno" de la home y desde las notificaciones (que traen turnoId).
export default function TurnoDetalleModal({ open, onClose, turnoId, variant = 'paciente' }) {
  const esMedico = variant === 'medico';

  const [turno, setTurno] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open || !turnoId) return undefined;

    let activo = true;
    setCargando(true);
    setError('');
    setTurno(null);

    getTurnoPorId(turnoId)
      .then((dto) => {
        if (activo) setTurno(adaptarTurno(dto));
      })
      .catch((e) => {
        if (activo) setError(mensajeDeError(e, 'No pudimos cargar el detalle del turno.'));
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [open, turnoId]);

  const persona = turno && (esMedico ? turno.paciente : turno.medico);
  const costo = turno && formatearCostoTurno(turno.costo);
  const direccion =
    turno?.direccion && turno.direccion !== turno.sede ? turno.direccion : '';
  // Un turno es por especialidad XOR práctica: mostramos el que realmente tenga.
  const servicio = turno && (turno.especialidad || turno.practica);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Detalle del turno"
      width={480}
      footer={
        <Button variant="secondary" onClick={onClose}>
          Cerrar
        </Button>
      }
    >
      {cargando && <p className="turno-detalle__msg">Cargando detalle...</p>}

      {error && !cargando && <p className="turno-detalle__error">{error}</p>}

      {turno && !cargando && !error && (
        <div className="turno-detalle">
          <div className="turno-detalle__top">
            <div>
              <h3>{persona?.nombre || (esMedico ? 'Paciente' : 'Médico')}</h3>
            </div>

            <Pill variant={ESTADO_VARIANT[turno.estado] || 'neutral'}>
              {turno.estado}
            </Pill>
          </div>

          <dl className="turno-detalle__list">
            <dt>
              <Icon name="stethoscope" size={15} /> Servicio
            </dt>
            <dd>{servicio}</dd>

            <dt>
              <Icon name="calendarCheck" size={15} /> Fecha y hora
            </dt>
            <dd>
              {getTextoFechaTurno(turno)}, {turno.hora}
            </dd>

            <dt>
              <Icon name="mapPin" size={15} /> Sede
            </dt>
            <dd>
              {turno.sede}
              {direccion && ` — ${direccion}`}
            </dd>

            {esMedico && persona?.dni && (
              <>
                <dt>
                  <Icon name="fileText" size={15} /> DNI
                </dt>
                <dd>{persona.dni}</dd>
              </>
            )}

            <dt>
              <Icon name="dollar" size={15} /> Costo
            </dt>
            <dd>{costo || 'Según tu cobertura'}</dd>
          </dl>
        </div>
      )}
    </Modal>
  );
}
