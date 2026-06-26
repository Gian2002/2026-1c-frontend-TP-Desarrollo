import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Card from '../card/Card';
import Button from '../button/Button';
import Pill from '../pill/Pill';
import Icon from '../icon/Icon';
import ConfirmModal from '../modals/confirm-modal/ConfirmModal';
import ReprogramarModal from '../modals/reprogramar-modal/ReprogramarModal';

import useConfirmModal from '../../hooks/useConfirmModal';
import { getTextoFechaTurno, esTurnoPasado, esTurnoDeHoy } from '../../utils/fechasTurnos';

import './TurnoCard.css';

const ESTADO_VARIANT = {
  Confirmado: 'success',
  Pendiente: 'warning',
  Cancelado: 'danger',
  Realizado: 'neutral',
};

function formatearCosto(costo) {
  if (!costo) return null;

  return costo.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  });
}

function TurnoInfoMedico({ turno }) {
  const paciente = turno.paciente || {};
  const datosPaciente = [
    paciente.dni ? `DNI ${paciente.dni}` : null,
    paciente.edad ? `${paciente.edad} anos` : null,
  ].filter(Boolean).join(' - ');
  const cobertura = [
    paciente.obraSocial,
    paciente.plan,
  ].filter(Boolean).join(' / ');

  return (
    <>
      <div className="turno-card__persona">
        <h3>{paciente.nombre || 'Paciente'}</h3>
        {datosPaciente && <p>{datosPaciente}</p>}
        {cobertura && <p>{cobertura}</p>}
      </div>

      <div className="turno-card__info">
        <div>
          <strong>{turno.practica}</strong>
          <span>{turno.especialidad}</span>
        </div>

        <div className="turno-card__meta">
          <Icon name="mapPin" size={15} />
          <span>{turno.sede}</span>
        </div>
      </div>
    </>
  );
}

function TurnoInfoPaciente({ turno }) {
  const costoFormateado = formatearCosto(turno.costo);
  const medico = turno.medico || {};

  return (
    <>
      <div className="turno-card__persona">
        <h3>{medico.nombre || 'Medico'}</h3>
        <p>{turno.especialidad}</p>
      </div>

      <div className="turno-card__info">
        <div>
          <div className="turno-card__practica-row">
            <strong>{turno.practica}</strong>

            {costoFormateado && (
              <span className="turno-card__costo">
                {costoFormateado}
              </span>
            )}
          </div>

          <span>{turno.sede}</span>
        </div>

        <div className="turno-card__meta">
          <Icon name="mapPin" size={15} />
          <span>{turno.direccion || turno.sede}</span>
        </div>
      </div>
    </>
  );
}

function TurnoActions({
  variant,
  turno,
  onReprogramarTurno,
  onMarcarRealizado,
  onConfirmarTurno,
  onCancelarTurno,
  onFeedback,
}) {
  const esMedico = variant === 'medico';
  const navigate = useNavigate();
  const [isReprogramarOpen, setIsReprogramarOpen] = useState(false);
  const cancelModal = useConfirmModal();

  const handleVerPaciente = () => {
    if (turno.paciente?.id) {
      navigate(`/medico/pacientes/${turno.paciente.id}`);
    }
  };

  const handleAbrirCancelar = () => {
    cancelModal.openModal(turno);
  };

  const handleConfirmarCancelar = () => {
    if (onCancelarTurno) {
      onCancelarTurno(cancelModal.context?.id);
      if (onFeedback) onFeedback('Turno cancelado exitosamente');
    }
    cancelModal.closeModal();
  };

  const handleConfirmar = () => {
    if (onConfirmarTurno) {
      onConfirmarTurno(turno.id);
      if (onFeedback) onFeedback('Turno confirmado exitosamente');
    }
  };

  const handleAbrirRealizado = () => {
    if (onMarcarRealizado) {
      onMarcarRealizado(turno.id);
      if (onFeedback) onFeedback('Turno marcado como realizado');
    }
  };

  const handleAbrirReprogramar = () => {
    setIsReprogramarOpen(true);
  };

  const handleCerrarReprogramar = () => {
    setIsReprogramarOpen(false);
  };

  const handleConfirmarReprogramacion = (disponibilidad) => {
    if (onReprogramarTurno) {
      onReprogramarTurno(turno.id, disponibilidad);
      if (onFeedback) onFeedback('Turno reprogramado exitosamente');
    }
    handleCerrarReprogramar();
  };

  return (
    <>
      <div className="turno-card__acciones">
        {esMedico && turno.paciente?.id && (
          <Button
            variant="ghost"
            iconLeft="user"
            onClick={handleVerPaciente}
          >
            Ver paciente
          </Button>
        )}

        {esMedico && turno.estado === 'Pendiente' && (
          <Button
            variant="success"
            iconLeft="check"
            onClick={handleConfirmar}
          >
            Confirmar
          </Button>
        )}

        {esMedico && turno.estado === 'Confirmado' && (
          <>
            {esTurnoDeHoy(turno) && esTurnoPasado(turno) && (
              <Button
                variant="ghost"
                iconLeft="checkCircle"
                onClick={handleAbrirRealizado}
              >
                Realizado
              </Button>
            )}
            <Button
              variant="ghost"
              iconLeft="calendar"
              onClick={handleAbrirReprogramar}
            >
              Reprogramar
            </Button>
          </>
        )}

        {!esMedico && turno.estado !== 'Realizado' && turno.estado !== 'Cancelado' && (
          <Button
            variant="ghost"
            iconLeft="calendar"
            onClick={handleAbrirReprogramar}
          >
            Reprogramar
          </Button>
        )}

        {turno.estado !== 'Realizado' && turno.estado !== 'Cancelado' && (
          <Button
            variant="danger"
            iconLeft="xCircle"
            onClick={handleAbrirCancelar}
          >
            Cancelar
          </Button>
        )}
      </div>

      <ConfirmModal
        open={cancelModal.isOpen}
        onClose={cancelModal.closeModal}
        onConfirm={handleConfirmarCancelar}
        title="Cancelar turno"
        message="Estas seguro de que queres cancelar este turno?"
        confirmLabel="Si, cancelar"
        cancelLabel="Volver"
      />

      <ReprogramarModal
        open={isReprogramarOpen}
        onClose={handleCerrarReprogramar}
        turno={turno}
        variant={variant}
        onConfirmarReprogramacion={handleConfirmarReprogramacion}
      />
    </>
  );
}

export default function TurnoCard({
  turno,
  variant = 'medico',
  onReprogramarTurno,
  onMarcarRealizado,
  onConfirmarTurno,
  onCancelarTurno,
  onFeedback,
}) {
  const esMedico = variant === 'medico';

  return (
    <Card className={`turno-card turno-card--${variant}`}>
      <div className="turno-card__hora">
        <span>{turno.hora}</span>
        <small>{getTextoFechaTurno(turno)}</small>
      </div>

      {esMedico ? (
        <TurnoInfoMedico turno={turno} />
      ) : (
        <TurnoInfoPaciente turno={turno} />
      )}

      <div className="turno-card__estado">
        <Pill variant={ESTADO_VARIANT[turno.estado] || 'neutral'}>
          {turno.estado}
        </Pill>
      </div>

      <TurnoActions
        variant={variant}
        turno={turno}
        onReprogramarTurno={onReprogramarTurno}
        onMarcarRealizado={onMarcarRealizado}
        onConfirmarTurno={onConfirmarTurno}
        onCancelarTurno={onCancelarTurno}
        onFeedback={onFeedback}
      />
    </Card>
  );
}
