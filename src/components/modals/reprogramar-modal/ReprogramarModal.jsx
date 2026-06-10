import { useEffect, useState } from 'react';

import Modal from '../modal/Modal';
import Button from '../../button/Button';

import './ReprogramarModal.css';

const DISPONIBILIDADES = [
  '05/06/2026 - 10:00',
  '06/06/2026 - 15:30',
  '07/06/2026 - 09:15',
  '10/06/2026 - 12:45',
];

export default function ReprogramarModal({
  open,
  onClose,
  turno,
  variant = 'paciente',
  onConfirmarReprogramacion,
}) {
  const [seleccion, setSeleccion] = useState(DISPONIBILIDADES[0]);

  useEffect(() => {
    if (open) {
      setSeleccion(DISPONIBILIDADES[0]);
    }
  }, [open]);

  const medicoNombre = turno?.medico?.nombre || 'Profesional';

  const handleConfirmar = () => {
    onConfirmarReprogramacion?.(seleccion);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Reprogramar turno"
      width={520}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleConfirmar}>
            Confirmar nuevo turno
          </Button>
        </>
      }
    >
      <p className="reprogramar-modal__intro">
        {variant === 'medico'
          ? 'Selecciona otra de tus disponibilidades'
          : `Selecciona una nueva disponibilidad de ${medicoNombre}.`}
      </p>

      <div className="reprogramar-modal__options">
        {DISPONIBILIDADES.map((disponibilidad) => (
          <label
            key={disponibilidad}
            className={`reprogramar-modal__option ${
              seleccion === disponibilidad ? 'is-selected' : ''
            }`}
          >
            <input
              type="radio"
              name="disponibilidad"
              value={disponibilidad}
              checked={seleccion === disponibilidad}
              onChange={() => setSeleccion(disponibilidad)}
            />
            <span>{disponibilidad}</span>
          </label>
        ))}
      </div>
    </Modal>
  );
}
