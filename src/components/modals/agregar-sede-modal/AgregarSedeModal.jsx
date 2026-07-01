import { useState, useEffect } from 'react';

import Modal  from '../modal/Modal';
import Button from '../../button/Button';
import { mensajeDeError } from '../../../api/client';

import './AgregarSedeModal.css';

const FORM_INICIAL = { sedeId: '' };

function validar(form) {
  const errores = {};
  if (!form.sedeId) errores.sede = 'Seleccioná una sede';
  return errores;
}

export default function AgregarSedeModal({
  open,
  onClose,
  onConfirm,
  sedes = [],
}) {
  const [form,      setForm]      = useState(FORM_INICIAL);
  const [errores,   setErrores]   = useState({});
  const [guardando, setGuardando] = useState(false);
  const [errorGuardar, setErrorGuardar] = useState(null);

  useEffect(() => {
    if (open) {
      setForm(FORM_INICIAL);
      setErrores({});
      setGuardando(false);
      setErrorGuardar(null);
    }
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: undefined }));
  };

  const resetear = () => { setForm(FORM_INICIAL); setErrores({}); };

  const handleGuardar = () => {
    const nuevosErrores = validar(form);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setGuardando(true);
    setErrorGuardar(null);
    Promise.resolve(onConfirm(form.sedeId))
      .then(() => {
        setGuardando(false);
        resetear();
        onClose();
      })
      .catch((e) => {
        setGuardando(false);
        setErrorGuardar(mensajeDeError(e, 'No se pudo agregar la sede.'));
      });
  };

  const handleClose = () => {
    if (guardando) return;
    resetear();
    onClose();
  };

  const inputClass = (campo) =>
    `agregar-sede__input${errores[campo] ? ' agregar-sede__input--error' : ''}`;

  const opciones = sedes.map((s) => ({
    value: s.id,
    label: s.direccion ? `${s.nombre} — ${s.direccion}` : s.nombre,
  }));

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Agregar sede"
      width={480}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={guardando}>Cancelar</Button>
          <Button variant="primary" onClick={handleGuardar} disabled={guardando}>
            {guardando ? 'Agregando...' : 'Agregar sede'}
          </Button>
        </>
      }
    >
      <div className="agregar-sede__form">
        <p className="agregar-sede__subtitle sm-caption sm-muted">
          Elegí, de las sedes disponibles, en cuál querés empezar a atender.
        </p>

        <div className="agregar-sede__group">
          <label className="agregar-sede__label">Sede</label>
          <select
            name="sedeId"
            className={inputClass('sede')}
            value={form.sedeId}
            onChange={handleChange}
          >
            <option value="" disabled>Seleccioná una sede</option>
            {opciones.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errores.sede && <span className="agregar-sede__error">{errores.sede}</span>}
          {opciones.length === 0 && (
            <span className="agregar-sede__error">
              Ya estás asociado a todas las sedes disponibles.
            </span>
          )}
        </div>

        {errorGuardar && (
          <p className="agregar-sede__error" role="alert">{errorGuardar}</p>
        )}
      </div>
    </Modal>
  );
}
