import Modal from '../modal/Modal';
import Button from '../../button/Button';

import './ConfirmModal.css';

export default function ConfirmModal({
  open,
  title = 'Confirmar acción',
  message = '¿Estás seguro de que querés realizar esta acción?',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Volver',
  onConfirm,
  onClose,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      width={460}
      footer={
        <>
          <Button variant="danger" onClick={onClose}>
            {cancelLabel}
          </Button>

          <Button variant="secondary" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="confirm-modal__message">
        {message}
      </p>
    </Modal>
  );
}