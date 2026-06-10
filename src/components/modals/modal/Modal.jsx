import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../../icon/Icon';
import './Modal.css';

const FOCO_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({ open, onClose, title, children, footer, width = 560 }) {
  const dialogRef = useRef(null);
  const tituloId = useId();

  useEffect(() => {
    if (!open) return undefined;

    // Recordá qué elemento tenía el foco para devolvérselo al cerrar.
    const elementoPrevio = document.activeElement;

    function onKey(e) {
      if (e.key === 'Escape') {
        onClose?.();
        return;
      }
      // Atrapá el foco dentro del diálogo (Tab / Shift+Tab).
      if (e.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll(FOCO_SELECTOR);
        if (!focusables || focusables.length === 0) return;
        const primero = focusables[0];
        const ultimo = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    }

    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Mové el foco al diálogo al abrir.
    const focusables = dialogRef.current?.querySelectorAll(FOCO_SELECTOR);
    (focusables && focusables.length ? focusables[0] : dialogRef.current)?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      // Devolvé el foco al elemento que lo tenía antes de abrir.
      if (elementoPrevio instanceof HTMLElement) elementoPrevio.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const content = (
    <div className="sm-modal-scrim" onClick={onClose}>
      <div
        ref={dialogRef}
        className="sm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? tituloId : undefined}
        aria-label={title ? undefined : 'Diálogo'}
        tabIndex={-1}
        style={{ maxWidth: width }}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || onClose) && (
          <div className="sm-modal__head">
            {title && <h2 id={tituloId} className="sm-modal__title">{title}</h2>}
            {onClose && (
              <button type="button" className="sm-modal__close" onClick={onClose} aria-label="Cerrar">
                <Icon name="x" size={20} />
              </button>
            )}
          </div>
        )}
        <div className="sm-modal__body">{children}</div>
        {footer && <div className="sm-modal__foot">{footer}</div>}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
