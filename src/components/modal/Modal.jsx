import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../icon/Icon';
import './Modal.css';

export default function Modal({ open, onClose, title, children, footer, width = 560 }) {
  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) { if (e.key === 'Escape') onClose?.(); }
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const content = (
    <div className="sm-modal-scrim" onClick={onClose}>
      <div
        className="sm-modal"
        role="dialog"
        aria-modal="true"
        style={{ maxWidth: width }}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || onClose) && (
          <div className="sm-modal__head">
            {title && <h2 className="sm-modal__title">{title}</h2>}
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
