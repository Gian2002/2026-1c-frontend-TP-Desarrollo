import { useNavigate } from 'react-router-dom';

import Card from '../card/Card';
import Button from '../button/Button';
import Pill from '../pill/Pill';
import Icon from '../icon/Icon';
import ConfirmModal from '../confirm-modal/confirmModal';

import useConfirmModal from '../../hooks/useConfirmModal';
import { getTextoFechaTurno } from '../../utils/fechasTurnos';

import './turnoCard.css';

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
  return (
    <>
      <div className="turno-card__persona">
        <h3>{turno.paciente.nombre}</h3>
        <p>
          DNI {turno.paciente.dni} · {turno.paciente.edad} años
        </p>
        <p>
          {turno.paciente.obraSocial} / {turno.paciente.plan}
        </p>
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

  return (
    <>
      <div className="turno-card__persona">
        <h3>{turno.medico.nombre}</h3>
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

function TurnoActions({ variant, turno }) {
  const navigate = useNavigate();
  const esMedico = variant === 'medico';

  const cancelModal = useConfirmModal();

  const pacienteId = turno.paciente?.id;

  const handleVerPaciente = () => {
    if (!pacienteId) return;

    navigate(`/medico/pacientes/${pacienteId}`);
  };

  const handleAbrirCancelar = () => {
    cancelModal.openModal(turno);
  };

  const handleConfirmarCancelar = () => {
    console.log('Cancelar turno:', cancelModal.context?.id);
    cancelModal.closeModal();
  };

  return (
    <>
      <div className="turno-card__acciones">
        {esMedico ? (
          <>
            <Button
              variant="ghost"
              iconLeft="user"
              onClick={handleVerPaciente}
              disabled={!pacienteId}
            >
              Ver paciente
            </Button>

            <Button variant="ghost" iconLeft="pencil">
              Modificar
            </Button>
          </>
        ) : (
          <Button variant="ghost" iconLeft="calendar">
            Reprogramar
          </Button>
        )}

        <Button
          variant="danger"
          iconLeft="xCircle"
          onClick={handleAbrirCancelar}
        >
          Cancelar
        </Button>
      </div>

      <ConfirmModal
        open={cancelModal.isOpen}
        onClose={cancelModal.closeModal}
        onConfirm={handleConfirmarCancelar}
        title="Cancelar turno"
        message="¿Estás seguro de que querés cancelar este turno?"
        confirmLabel="Sí, cancelar"
        cancelLabel="Volver"
      />
    </>
  );
}

export default function TurnoCard({ turno, variant = 'medico' }) {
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

      <TurnoActions variant={variant} turno={turno} />
    </Card>
  );
}