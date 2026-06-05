import Modal from '../modal/Modal';
import Button from '../button/Button';

import './modificarTurnoModal.css';

export default function ModificarTurnoModal({
  open,
  onClose,
  turno,
  onMarcarRealizado,
  onReprogramar,
  puedeMarcarRealizado = true,
  puedeReprogramar = true,
}) {
  const estadoTurno = turno?.estado || 'Desconocido';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modificar turno"
      width={480}
      footer={
        <>
          <Button variant="secondary" onClick={onReprogramar} disabled={!puedeReprogramar}>
            Reprogramar turno
          </Button>
          <Button
            variant="primary"
            onClick={onMarcarRealizado}
            disabled={!puedeMarcarRealizado}
            className="modificar-turno-modal__action"
          >
            Marcar como realizado
          </Button>
        </>
      }
    >
      <p className="modificar-turno-modal__message">
        ¿Que accion deseas realizar con este turno?
      </p>
      {turno?.paciente?.nombre && (
        <p className="modificar-turno-modal__detail">
          Paciente: {turno.paciente.nombre}
        </p>
      )}
      <p className="modificar-turno-modal__detail">
        Estado: {estadoTurno}
      </p>
    </Modal>
  );
}
