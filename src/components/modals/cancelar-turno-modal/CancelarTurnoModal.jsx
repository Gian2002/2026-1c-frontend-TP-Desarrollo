import { useEffect, useState } from 'react';

import Modal from '../modal/Modal';
import Button from '../../button/Button';
import Select from '../../form/Select';
import { mensajeDeError } from '../../../api/client';

import './CancelarTurnoModal.css';

const MOTIVOS_PACIENTE = [
  'No puedo asistir',
  'Ya no necesito el turno',
  'Conseguí otro turno',
  'Problema de horario',
  'Otro motivo',
];

const MOTIVOS_MEDICO = [
  'Imprevisto del profesional',
  'Reprogramación de agenda',
  'Emergencia médica',
  'El paciente no puede asistir',
  'Otro motivo',
];

// Modal de cancelación con un desplegable de motivos.
// `onConfirmar(motivo)` debe devolver una promesa: si resuelve, cierra; si falla, muestra el error.
export default function CancelarTurnoModal({ open, onClose, onConfirmar, variant = 'paciente' }) {
  const MOTIVOS = variant === 'medico' ? MOTIVOS_MEDICO : MOTIVOS_PACIENTE;

  const [motivo, setMotivo] = useState(MOTIVOS[0]);
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState(null);

  // Al abrir, arranca limpio.
  useEffect(() => {
    if (open) {
      const motivosVariant = variant === 'medico' ? MOTIVOS_MEDICO : MOTIVOS_PACIENTE;
      setMotivo(motivosVariant[0]);
      setConfirmando(false);
      setError(null);
    }
  }, [open, variant]);

  const handleConfirmar = () => {
    setConfirmando(true);
    setError(null);
    Promise.resolve(onConfirmar(motivo))
      .then(() => {
        setConfirmando(false);
        onClose();
      })
      .catch((e) => {
        setConfirmando(false);
        setError(mensajeDeError(e, 'No se pudo cancelar el turno.'));
      });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Cancelar turno"
      width={460}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={confirmando}>
            Volver
          </Button>
          <Button variant="danger" onClick={handleConfirmar} disabled={confirmando}>
            {confirmando ? 'Cancelando...' : 'Sí, cancelar'}
          </Button>
        </>
      }
    >
      <p className="cancelar-turno__pregunta">¿Por qué querés cancelar este turno?</p>

      <Select
        label="Motivo de cancelación"
        options={MOTIVOS.map((m) => ({ value: m, label: m }))}
        value={motivo}
        onChange={(e) => setMotivo(e.target.value)}
      />

      {error && <p className="cancelar-turno__error">{error}</p>}
    </Modal>
  );
}
